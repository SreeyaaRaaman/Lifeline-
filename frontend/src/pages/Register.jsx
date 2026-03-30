import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Heart, ArrowRight } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '', password: '', role: 'Donor', bloodGroup: 'A+',
    location: { lat: 0, lng: 0 }
  });
  const [error, setError] = useState('');
  const [locationEnabled, setLocationEnabled] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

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
        () => setError("Failed to get location. Please allow location access.")
      );
    } else {
      setError("Geolocation is not supported by this browser.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!locationEnabled) {
      setError("Please enable location before registering.");
      return;
    }
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.user.role);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      if (res.data.user.role === 'Donor') navigate('/dashboard/donor');
      else navigate('/dashboard/requestor');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-white">
      {/* Visual Section */}
      <div className="hidden lg:block lg:w-1/2 relative bg-gray-900">
        <div className="absolute inset-0 bg-brand-900/50 z-10 mix-blend-multiply"></div>
        <img 
          src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=1600" 
          alt="Hands together community" 
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent z-20 flex flex-col justify-end p-12">
          <Heart className="text-red-400 w-12 h-12 mb-6 fill-red-400" />
          <h2 className="text-4xl font-extrabold text-white mb-4">Join Our Community</h2>
          <p className="text-xl text-gray-200 max-w-lg">Become a part of the Lifeline+ network. Whether you're here to save a life, or finding someone who can save yours, you are in the right place.</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative overflow-y-auto max-h-screen">
        <div className="absolute top-8 left-8 lg:hidden">
          <Link to="/" className="text-brand-600 font-bold text-xl">Lifeline+</Link>
        </div>
        
        <div className="max-w-md w-full space-y-8 my-auto">
          <div>
            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Create Account</h2>
            <p className="mt-4 text-lg text-gray-500">Sign up and get started in seconds.</p>
          </div>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="text-red-600 text-sm font-medium bg-red-50 p-4 rounded-xl border border-red-100 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500"></span>{error}</div>}
            
            <div className="space-y-5">
              <input 
                name="username" type="text" required placeholder="Username" 
                onChange={handleChange} 
                className="appearance-none rounded-xl relative block w-full px-5 py-4 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-base sm:text-lg" 
              />
              <input 
                name="password" type="password" required placeholder="Password" 
                onChange={handleChange} 
                className="appearance-none rounded-xl relative block w-full px-5 py-4 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-base sm:text-lg" 
              />
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                  <select name="role" onChange={handleChange} className="appearance-none rounded-xl block w-full px-5 py-4 border border-gray-300 text-gray-900 focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-base sm:text-lg bg-white">
                    <option value="Donor">Donor</option>
                    <option value="Requestor">Requestor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Group</label>
                  <select name="bloodGroup" onChange={handleChange} className="appearance-none rounded-xl block w-full px-5 py-4 border border-gray-300 text-gray-900 focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-base sm:text-lg bg-white">
                    {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                  </select>
                </div>
              </div>

              <button 
                type="button" 
                onClick={enableLocation} 
                className={`w-full flex items-center justify-center gap-2 py-4 px-4 rounded-xl border-2 font-bold transition text-lg ${locationEnabled ? 'bg-green-50 text-green-700 border-green-200' : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'}`}
              >
                <MapPin size={20} className={locationEnabled ? 'text-green-600' : 'text-gray-400'} />
                {locationEnabled ? "Location Verified" : "Enable Location"}
              </button>
            </div>

            <button type="submit" className="group w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent text-lg font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 shadow-xl hover:shadow-brand-500/40 transition-all">
              Register <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="text-center pt-4">
              <p className="text-base text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="font-bold text-brand-600 hover:text-brand-500 transition">
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
