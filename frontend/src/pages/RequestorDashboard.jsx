import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapPin, Activity, Shield, Droplet, Clock, CheckCircle } from 'lucide-react';

const RequestorDashboard = () => {
  const [formData, setFormData] = useState({
    patientName: '', bloodGroup: 'A+', unitsRequired: 1,
    patientCondition: 'Stable', timeRemainingHours: 24,
    phoneNumber: '', hospitalName: '',
    location: { lat: 0, lng: 0 }
  });
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState('');
  const [myRequests, setMyRequests] = useState([]);

  useEffect(() => {
    const fetchMyRequests = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await axios.get('http://localhost:5000/api/requests/my-requests', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMyRequests(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMyRequests();
    const interval = setInterval(fetchMyRequests, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleRequestDonor = async (donorId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(`http://localhost:5000/api/requests/${response.request._id}/request-donor`, { donorId }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRequestedDonors(prev => ({ ...prev, [donorId]: true }));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to request donor');
    }
  };

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
  const conditions = ['Stable', 'Serious', 'Critical'];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const enableLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            location: { lat: position.coords.latitude, lng: position.coords.longitude }
          });
          setLocationEnabled(true);
        },
        () => setError("Failed to get location.")
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!locationEnabled) return setError("Please enable location.");
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/requests', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResponse(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  const getUrgencyColor = (level) => {
    if(level === 'Critical') return 'bg-red-100 text-red-800 border-red-200';
    if(level === 'High') return 'bg-orange-100 text-orange-800 border-orange-200';
    if(level === 'Medium') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-green-100 text-green-800 border-green-200';
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16 font-sans pb-16">
      <div className="bg-gray-900 text-white relative py-16 mb-10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-red-900/70 z-10 mix-blend-multiply"></div>
          <img 
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2000" 
            alt="Emergency hospital" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider uppercase">Request Blood</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">Submit an Emergency Request</h1>
              <p className="text-red-100 text-lg max-w-lg">Instantly tap into our network of donors. Fill out the details below and our AI will prioritize your request.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="text-red-500 bg-red-50 p-3 rounded-lg text-sm">{error}</div>}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name</label>
                <input required type="text" name="patientName" onChange={handleChange} className="w-full rounded-xl border-gray-300 border px-4 py-2 bg-gray-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                <select name="bloodGroup" onChange={handleChange} className="w-full rounded-xl border-gray-300 border px-4 py-2 bg-gray-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-brand-500">
                  {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input required type="tel" name="phoneNumber" onChange={handleChange} className="w-full rounded-xl border-gray-300 border px-4 py-2 bg-gray-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-brand-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hospital Name & City</label>
                <input required type="text" name="hospitalName" onChange={handleChange} className="w-full rounded-xl border-gray-300 border px-4 py-2 bg-gray-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                <select name="bloodGroup" onChange={handleChange} className="w-full rounded-xl border-gray-300 border px-4 py-2 bg-gray-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-brand-500">
                  {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Units Required</label>
                <input required type="number" min="1" name="unitsRequired" onChange={handleChange} defaultValue={1} className="w-full rounded-xl border-gray-300 border px-4 py-2 bg-gray-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-brand-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time Remaining (Hours)</label>
                <input required type="number" min="1" name="timeRemainingHours" onChange={handleChange} defaultValue={24} className="w-full rounded-xl border-gray-300 border px-4 py-2 bg-gray-50 focus:bg-white transition outline-none focus:ring-2 focus:ring-brand-500" />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient Condition</label>
                <div className="grid grid-cols-3 gap-4">
                  {conditions.map(cond => (
                    <label key={cond} className={`cursor-pointer rounded-xl border px-4 py-3 text-center transition ${formData.patientCondition === cond ? 'bg-brand-50 border-brand-500 text-brand-700 shadow-sm' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'}`}>
                      <input type="radio" name="patientCondition" value={cond} checked={formData.patientCondition === cond} onChange={handleChange} className="hidden" />
                      <span className="font-medium">{cond}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button type="button" onClick={enableLocation} className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-medium transition ${locationEnabled ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100'}`}>
                <MapPin size={20} />
                {locationEnabled ? "Location Enabled" : "Turn On Location"}
              </button>
              
              <button type="submit" disabled={loading} className="flex-1 bg-brand-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-brand-700 transition shadow-md disabled:bg-gray-400">
                {loading ? 'Processing...' : 'Submit Request'}
              </button>
            </div>
          </form>
        </div>

        {response && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center text-gray-800">
                <div className="flex justify-center mb-4">
                    <Activity className="w-12 h-12 text-brand-500" />
                </div>
                <h3 className="text-xl font-bold mb-2">AI Urgency Assessment</h3>
                <p className="mb-4 text-gray-500">Our machine learning model analyzed your request.</p>
                <span className={`inline-block px-6 py-2 rounded-full font-bold border ${getUrgencyColor(response.request.urgencyLevel)}`}>
                  {response.request.urgencyLevel} Priority
                </span>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-8">Nearby Matched Donors</h2>
            {response.matchedDonors.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                {response.matchedDonors.map((match, idx) => (
                  <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:border-brand-300 transition hover:shadow-md gap-4">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                        {match.donor.username} <Droplet className="w-4 h-4 text-brand-500 fill-brand-500" />
                      </h3>
                      <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
                        <MapPin size={14} /> {match.distance} km away
                      </p>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <span className="font-bold text-xl text-brand-600 bg-brand-50 px-3 py-1 rounded-lg">{match.donor.bloodGroup}</span>
                      <button 
                        onClick={() => handleRequestDonor(match.donor.id)}
                        disabled={requestedDonors[match.donor.id]}
                        className={`flex-1 sm:flex-none px-4 py-2 rounded-xl font-medium transition ${requestedDonors[match.donor.id] ? 'bg-green-100 text-green-700 cursor-not-allowed' : 'bg-brand-600 text-white hover:bg-brand-700 shadow-sm'}`}
                      >
                        {requestedDonors[match.donor.id] ? 'Requested' : 'Request'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-8 text-center text-gray-500 border border-gray-100 mt-4">
                <p>No nearby donors found within 50km for {formData.bloodGroup}. We'll notify registered donors soon.</p>
              </div>
            )}
          </div>
        )}
        {myRequests.length > 0 && (
          <div className="mt-12 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">My Requests</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myRequests.map((req, idx) => (
                <div key={idx} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between hover:shadow-md transition">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-bold text-lg text-gray-900">{req.patientName}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${req.status === 'Accepted' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-yellow-100 text-yellow-800 border-yellow-200'}`}>
                        {req.status}
                      </span>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><span className="font-medium text-gray-700">Blood Group:</span> {req.bloodGroup}</p>
                      <p><span className="font-medium text-gray-700">Hospital:</span> {req.hospitalName}</p>
                      <p><span className="font-medium text-gray-700">Units:</span> {req.unitsRequired}</p>
                      <p><span className="font-medium text-gray-700">Urgency:</span> {req.urgencyLevel}</p>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    {req.status === 'Accepted' && req.acceptedBy ? (
                      <div className="flex items-center gap-3 text-green-700 bg-green-50 p-3 rounded-xl border border-green-100">
                        <CheckCircle className="w-6 h-6 shrink-0" />
                        <div>
                          <p className="font-bold">Accepted by: {req.acceptedBy.username}</p>
                          <p className="text-xs">The donor has received your contact details.</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-yellow-600">
                        <Clock className="w-5 h-5" />
                        <span className="font-medium text-sm">Waiting for donors to accept...</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestorDashboard;
