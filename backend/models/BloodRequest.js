const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  requestorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  patientName: { type: String, required: true },
  bloodGroup: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'], required: true },
  unitsRequired: { type: Number, required: true },
  patientCondition: { type: String, enum: ['Stable', 'Serious', 'Critical'], required: true },
  timeRemainingHours: { type: Number, required: true },
  urgencyLevel: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'] },
  phoneNumber: { type: String, required: true },
  hospitalName: { type: String, required: true },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  requestedDonors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  acceptedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, default: 'Open' }
}, { timestamps: true });

module.exports = mongoose.model('BloodRequest', requestSchema);
