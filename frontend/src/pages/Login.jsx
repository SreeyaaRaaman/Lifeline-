import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Shield, ArrowRight } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.user.role);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      if (res.data.user.role === 'Donor') {
        navigate('/dashboard/donor');
      } else {
        navigate('/dashboard/requestor');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-white">
      {/* Visual Section */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 bg-brand-900/40 z-10 mix-blend-multiply"></div>
        <img 
          src="https://images.unsplash.com/photo-1579303350355-081e6b7204f1?auto=format&fit=crop&q=80&w=1600" 
          alt="Healthcare background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent z-20 flex flex-col justify-end p-12">
          <Shield className="text-brand-400 w-12 h-12 mb-6" />
          <h2 className="text-4xl font-extrabold text-white mb-4">Secure & Fast Access</h2>
          <p className="text-xl text-gray-200 max-w-lg">Every second counts. Log in to your Lifeline+ account to instantly connect with those who need you the most.</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative">
        <div className="absolute top-8 left-8 lg:hidden">
          <Link to="/" className="text-brand-600 font-bold text-xl">Lifeline+</Link>
        </div>
        
        <div className="max-w-md w-full space-y-10">
          <div>
            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Welcome Back</h2>
            <p className="mt-4 text-lg text-gray-500">Please sign in to access your dashboard.</p>
          </div>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="text-red-600 text-sm font-medium bg-red-50 p-4 rounded-xl border border-red-100 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500"></span>{error}</div>}
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                <input
                  name="username" type="text" required
                  className="appearance-none rounded-xl relative block w-full px-5 py-4 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-base sm:text-lg"
                  placeholder="Enter your username"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                <input
                  name="password" type="password" required
                  className="appearance-none rounded-xl relative block w-full px-5 py-4 border border-gray-300 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-base sm:text-lg"
                  placeholder="••••••••"
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="group w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent text-lg font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 shadow-xl hover:shadow-brand-500/40 transition-all">
              Sign In <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="text-center pt-4">
              <p className="text-base text-gray-600">
                Don't have an account?{' '}
                <Link to="/register" className="font-bold text-brand-600 hover:text-brand-500 transition">
                  Create one now
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
