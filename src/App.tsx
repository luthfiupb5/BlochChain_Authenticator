import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Verification from './pages/Verification';
import IssueCertificate from './pages/IssueCertificate';
import InstituteManagement from './pages/InstituteManagement';
import StudentProfile from './pages/StudentProfile';
import { AuthProvider } from './contexts/AuthContext';
import { BlockchainProvider } from './contexts/BlockchainContext';

function App() {
  return (
    <AuthProvider>
      <BlockchainProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <Navbar />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/verify" element={<Verification />} />
                <Route path="/issue" element={<IssueCertificate />} />
                <Route path="/institutes" element={<InstituteManagement />} />
                <Route path="/profile/:sun" element={<StudentProfile />} />
              </Routes>
            </main>
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
              }}
            />
          </div>
        </Router>
      </BlockchainProvider>
    </AuthProvider>
  );
}

export default App;