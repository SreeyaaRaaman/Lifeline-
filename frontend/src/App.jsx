import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import RequestorDashboard from './pages/RequestorDashboard';
import DonorDashboard from './pages/DonorDashboard';
import Home from './pages/Home';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard/requestor" element={<RequestorDashboard />} />
          <Route path="/dashboard/donor" element={<DonorDashboard />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
