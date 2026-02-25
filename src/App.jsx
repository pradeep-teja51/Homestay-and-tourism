import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Search from './pages/Search';
import Details from './pages/Details';
import AdminDashboard from './pages/AdminDashboard';
import HostDashboard from './pages/HostDashboard';
import GuideDashboard from './pages/GuideDashboard';
import Auth from './pages/Auth';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/homestay/:id" element={<Details />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/host" element={<HostDashboard />} />
            <Route path="/guide" element={<GuideDashboard />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </main>
        <footer style={{
          padding: '60px 0',
          backgroundColor: '#1A1A1A',
          color: '#FFFFFF',
          marginTop: '80px'
        }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
              <div>
                <h3 style={{ marginBottom: '20px', color: 'var(--secondary)' }}>WonderStay</h3>
                <p style={{ opacity: 0.7 }}>Connecting travellers with authentic local experiences and cozy homestays.</p>
              </div>
              <div>
                <h4 style={{ marginBottom: '20px' }}>Quick Links</h4>
                <ul style={{ listStyle: 'none', opacity: 0.7 }}>
                  <li style={{ marginBottom: '10px' }}>Explore Stays</li>
                  <li style={{ marginBottom: '10px' }}>Nearby Attractions</li>
                  <li style={{ marginBottom: '10px' }}>Become a Host</li>
                </ul>
              </div>
              <div>
                <h4 style={{ marginBottom: '20px' }}>Support</h4>
                <ul style={{ listStyle: 'none', opacity: 0.7 }}>
                  <li style={{ marginBottom: '10px' }}>Help Center</li>
                  <li style={{ marginBottom: '10px' }}>Safety Information</li>
                  <li style={{ marginBottom: '10px' }}>Cancellation Options</li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
