import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MapPin, AlertCircle, Droplet, Clock, Heart, Activity } from 'lucide-react';

const DonorDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/requests/nearby', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRequests(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch requests');
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const handleAcceptRequest = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(`http://localhost:5000/api/requests/${id}/accept`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Refresh requests to get full details
      const res = await axios.get('http://localhost:5000/api/requests/nearby', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRequests(res.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to accept request');
    }
  };

  const getUrgencyBadge = (level) => {
    switch(level) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'High': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div className="min-h-screen bg-gray-50 pt-16 font-sans pb-16">
      <div className="bg-gray-900 text-white relative py-16 mb-10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-brand-900/60 z-10 mix-blend-multiply"></div>
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000" 
            alt="Hospital environment" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider uppercase">Donor Profile</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">Welcome, {user?.username}</h1>
              <p className="text-gray-200 text-lg">Your blood group is <span className="font-bold text-white bg-brand-600/50 px-2 py-0.5 rounded">{user?.bloodGroup}</span>.</p>
            </div>
            <div className="mt-6 md:mt-0">
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-full font-bold shadow-lg">
                <Droplet size={20} className="fill-red-400 text-red-400" />
                Eligible to Donate
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Heart className="text-brand-500" /> Emergency Requests Near You</h2>

        {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6">{error}</div>}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {requests.length > 0 ? requests.map((req) => (
              <div key={req._id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
                <div className={`h-2 w-full ${req.urgencyLevel === 'Critical' ? 'bg-red-500' : 'bg-brand-500'}`}></div>
                <div className="p-6 sm:p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{req.patientName}'s Emergency</h3>
                      <p className="text-gray-500 text-sm mt-1">{req.unitsRequired} Units Required</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1 shadow-sm ${getUrgencyBadge(req.urgencyLevel)}`}>
                      <AlertCircle size={14} /> {req.urgencyLevel}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-4">
                      <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                        <Droplet size={20} className="text-brand-500 fill-brand-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Blood Group</p>
                        <p className="font-bold text-gray-900 text-lg">{req.bloodGroup}</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-4">
                      <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                        <MapPin size={20} className="text-blue-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Distance</p>
                        <p className="font-bold text-gray-900 text-lg">{req.distance} km</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-4 col-span-2 sm:col-span-1">
                      <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                        <Clock size={20} className="text-orange-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Time Remaining</p>
                        <p className="font-bold text-gray-900 text-lg">{req.timeRemainingHours} hrs</p>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-4 col-span-2 sm:col-span-1">
                      <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                        <Activity size={20} className="text-purple-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">Condition</p>
                        <p className="font-bold text-gray-900 text-lg">{req.patientCondition}</p>
                      </div>
                    </div>
                  </div>

                  {req.status === 'Accepted' && req.acceptedBy === user?.id ? (
                    <div className="bg-green-50 rounded-2xl p-4 border border-green-200">
                      <h4 className="font-bold text-green-800 text-lg mb-2 flex items-center gap-2">
                        <Heart size={20} className="fill-green-600 text-green-600" /> Complete Details Unlocked
                      </h4>
                      <div className="flex flex-col gap-2">
                        <p className="text-green-900"><strong>Contact Number:</strong> {req.phoneNumber}</p>
                        <p className="text-green-900"><strong>Hospital Name:</strong> {req.hospitalName}</p>
                        <p className="text-sm text-green-700 mt-2">Please reach out to the contact number immediately.</p>
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleAcceptRequest(req._id)}
                      className="w-full bg-brand-50 text-brand-600 font-bold text-lg py-4 rounded-2xl hover:bg-brand-600 hover:text-white transition shadow-sm border border-brand-100 hover:border-transparent">
                      Help {req.patientName} Now
                    </button>
                  )}
                </div>
              </div>
            )) : (
              <div className="col-span-1 xl:col-span-2 bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-sm mt-4">
                <Heart className="mx-auto h-20 w-20 text-gray-300 mb-6 fill-gray-50" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">No Requests Nearby</h3>
                <p className="text-gray-500 max-w-md mx-auto">There are currently no open requests for your blood group in your area. We'll notify you when someone needs your help.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DonorDashboard;
