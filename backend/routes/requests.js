const express = require('express');
const router = express.Router();
const axios = require('axios');
const jwt = require('jsonwebtoken');
const BloodRequest = require('../models/BloodRequest');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';
const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://127.0.0.1:8000/predict_urgency';

// Middleware to auth user
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Haversine formula
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  var R = 6371; 
  var dLat = deg2rad(lat2-lat1);  
  var dLon = deg2rad(lon2-lon1); 
  var a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  var d = R * c; // Distance in km
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI/180);
}

// Request blood (Requestor)
router.post('/', authMiddleware, async (req, res) => {
  if (req.user.role !== 'Requestor') return res.status(403).json({ message: 'Only Requestors can make requests' });
  
  try {
    const { patientName, bloodGroup, unitsRequired, patientCondition, timeRemainingHours, location, phoneNumber, hospitalName } = req.body;
    
    // Call ML API
    let urgencyLevel = 'Medium'; // default
    try {
      const mlResponse = await axios.post(ML_SERVICE_URL, {
        units_required: unitsRequired,
        patient_condition: patientCondition,
        time_remaining: timeRemainingHours
      });
      urgencyLevel = mlResponse.data.urgency_level;
    } catch (mlErr) {
      console.error('Error calling ML service:', mlErr.message);
    }

    const newRequest = new BloodRequest({
      requestorId: req.user.userId,
      patientName, bloodGroup, unitsRequired, patientCondition, timeRemainingHours, urgencyLevel, location,
      phoneNumber, hospitalName
    });

    await newRequest.save();

    // Match donors
    const allDonors = await User.find({ role: 'Donor', bloodGroup });
    const nearbyDonors = allDonors.map(donor => {
      const distance = getDistanceFromLatLonInKm(location.lat, location.lng, donor.location.lat, donor.location.lng);
      return { donor: { id: donor._id, username: donor.username, role: donor.role, bloodGroup: donor.bloodGroup }, distance: Math.round(distance * 10) / 10 };
    }).filter(d => d.distance <= 50)
      .sort((a, b) => a.distance - b.distance);

    res.json({ request: newRequest, matchedDonors: nearbyDonors });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Get nearby requests (Donor)
router.get('/nearby', authMiddleware, async (req, res) => {
  if (req.user.role !== 'Donor') return res.status(403).json({ message: 'Only Donors can view nearby requests' });

  try {
    const donor = await User.findById(req.user.userId);
    if (!donor || !donor.location) return res.status(400).json({ message: 'Donor location not set' });

    // Find requests where this donor is requested
    const openRequests = await BloodRequest.find({
      status: { $in: ['Open', 'Accepted'] },
      bloodGroup: donor.bloodGroup,
      requestedDonors: req.user.userId
    });
    
    const requestWithDistance = openRequests.map(req => {
      const distance = getDistanceFromLatLonInKm(donor.location.lat, donor.location.lng, req.location.lat, req.location.lng);
      const reqObj = req.toObject();
      
      // Hide private details unless accepted by this donor
      if (!reqObj.acceptedBy || reqObj.acceptedBy.toString() !== donor._id.toString()) {
        delete reqObj.phoneNumber;
        delete reqObj.hospitalName;
      }
      
      return { ...reqObj, distance: Math.round(distance * 10) / 10 };
    });

    // Sort by Urgency (Critical first), then Distance
    const urgencyWeight = { 'Critical': 1, 'High': 2, 'Medium': 3, 'Low': 4 };

    requestWithDistance.sort((a, b) => {
      if (urgencyWeight[a.urgencyLevel] !== urgencyWeight[b.urgencyLevel]) {
        return urgencyWeight[a.urgencyLevel] - urgencyWeight[b.urgencyLevel];
      }
      return a.distance - b.distance;
    });

    res.json(requestWithDistance);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Request a specific donor (Requestor)
router.post('/:id/request-donor', authMiddleware, async (req, res) => {
  if (req.user.role !== 'Requestor') return res.status(403).json({ message: 'Only Requestors can perform this action' });

  try {
    const { donorId } = req.body;
    const bloodRequest = await BloodRequest.findById(req.params.id);
    
    if (!bloodRequest) return res.status(404).json({ message: 'Request not found' });
    if (bloodRequest.requestorId.toString() !== req.user.userId) return res.status(403).json({ message: 'Unauthorized' });

    if (!bloodRequest.requestedDonors.includes(donorId)) {
      bloodRequest.requestedDonors.push(donorId);
      await bloodRequest.save();
    }
    res.json({ message: 'Donor requested successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Accept a request (Donor)
router.post('/:id/accept', authMiddleware, async (req, res) => {
  if (req.user.role !== 'Donor') return res.status(403).json({ message: 'Only Donors can accept requests' });

  try {
    const bloodRequest = await BloodRequest.findById(req.params.id);
    
    if (!bloodRequest) return res.status(404).json({ message: 'Request not found' });
    if (!bloodRequest.requestedDonors.includes(req.user.userId)) {
      return res.status(403).json({ message: 'You must be requested first' });
    }
    
    if (bloodRequest.status === 'Accepted' && bloodRequest.acceptedBy.toString() !== req.user.userId) {
      return res.status(400).json({ message: 'This request has already been accepted by another donor' });
    }

    bloodRequest.acceptedBy = req.user.userId;
    bloodRequest.status = 'Accepted';
    await bloodRequest.save();

    res.json({ message: 'Request accepted', request: bloodRequest });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

// Get my requests (Requestor)
router.get('/my-requests', authMiddleware, async (req, res) => {
  if (req.user.role !== 'Requestor') return res.status(403).json({ message: 'Only Requestors can view their requests' });
  try {
    const requests = await BloodRequest.find({ requestorId: req.user.userId }).populate('acceptedBy', 'username');
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
