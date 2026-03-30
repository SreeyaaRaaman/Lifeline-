import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Activity, Shield, Heart, Clock, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Hero Section */}
      <div className="relative pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=2000" 
            alt="Medical Background" 
            className="w-full h-full object-cover object-right"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-brand-600 font-semibold text-sm mb-6 border border-red-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              Smart Blood Donation Platform
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
              When Seconds <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-red-400">
                Matter Most
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              Lifeline+ is an advanced, AI-driven platform that connects blood donors with patients in urgent need. We use real-time geolocation and predictive models to ensure the right blood gets to the right person, instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register" className="flex items-center justify-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-700 transition shadow-xl hover:shadow-brand-500/40">
                Join as a Donor <ArrowRight size={20} />
              </Link>
              <Link to="/login" className="flex items-center justify-center gap-2 bg-white text-gray-800 border-2 border-gray-200 px-8 py-4 rounded-xl font-bold text-lg hover:border-brand-600 hover:text-brand-600 transition shadow-sm">
                Request Blood
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-600 rounded-3xl transform translate-x-4 translate-y-4 opacity-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000" 
                alt="Technology in Healthcare" 
                className="rounded-3xl shadow-2xl relative z-10 border border-white"
              />
              <div className="absolute -bottom-8 -right-8 glassmorphism p-6 rounded-2xl z-20 flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full"><Heart className="text-green-600 w-8 h-8 fill-green-600" /></div>
                <div>
                  <p className="text-sm text-gray-500 font-semibold">Lives Saved</p>
                  <p className="text-2xl font-black text-gray-900">10,000+</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Revolutionizing Blood Donation</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Traditional blood donation systems often struggle with delays and geographical mismatches during critical emergencies. Lifeline+ solves this by creating a robust, intelligent network.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Whether you are a donor looking to give back to your community, or a hospital requesting urgent blood units for a patient, our system prioritizes speed, accuracy, and absolute privacy.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <Activity className="text-brand-500 w-8 h-8 mb-4" />
                  <h4 className="font-bold text-gray-900 text-lg mb-2">Smart Matching</h4>
                  <p className="text-sm text-gray-500">Connecting you with exact blood groups nearby.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <Shield className="text-brand-500 w-8 h-8 mb-4" />
                  <h4 className="font-bold text-gray-900 text-lg mb-2">Data Privacy</h4>
                  <p className="text-sm text-gray-500">End-to-end encryption for your sensitive data.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">Platform Features</h2>
            <p className="text-xl text-gray-500">We leverage modern technology to minimize response times and maximize efficiency.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="group rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition duration-300">
              <div className="h-48 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" alt="Geolocation Map" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                <MapPin className="absolute bottom-4 left-4 text-white w-8 h-8" />
              </div>
              <div className="p-8 bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Live Geolocation</h3>
                <p className="text-gray-600 leading-relaxed">Our implementation of the Haversine formula instantly calculates the precise physical distance between donors and requests, filtering for those within a 50km radius.</p>
              </div>
            </div>

            <div className="group rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition duration-300">
              <div className="h-48 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1551076805-e18690c5e561?auto=format&fit=crop&q=80&w=800" alt="AI Server" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                <Activity className="absolute bottom-4 left-4 text-white w-8 h-8" />
              </div>
              <div className="p-8 bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-3">AI Urgency Prediction</h3>
                <p className="text-gray-600 leading-relaxed">Integrated Python machine learning models evaluate patient condition and time constraints to assign dynamic urgency scores, ensuring priority handling.</p>
              </div>
            </div>

            <div className="group rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition duration-300">
              <div className="h-48 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" alt="Secure Server" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                <Clock className="absolute bottom-4 left-4 text-white w-8 h-8" />
              </div>
              <div className="p-8 bg-white">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Real-time Updates</h3>
                <p className="text-gray-600 leading-relaxed">Both requestors and donors have access to personalized, auto-updating dashboards that communicate request statuses and direct contact points instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer CTA */}
      <div className="bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to make an impact?</h2>
          <p className="text-gray-400 mb-8 text-lg">Every drop counts. Join thousands of users making a real difference today.</p>
          <Link to="/register" className="inline-block bg-brand-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-brand-500 transition shadow-lg hover:shadow-brand-500/20">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
