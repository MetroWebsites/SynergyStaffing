import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Team from './pages/Team';
import EmployerServices from './pages/EmployerServices';
import CandidateCenter from './pages/CandidateCenter';
import Jobs from './pages/Jobs';
import Contact from './pages/Contact';
import ExpertisePage from './pages/ExpertisePage';
import './index.css';

// Mobile responsive CSS
const globalStyle = `
  @media (max-width: 900px) {
    .desktop-only {
      display: none !important;
    }
    .mobile-toggle {
      display: block !important;
    }
  }
  @media (max-width: 768px) {
    .two-col-grid {
      grid-template-columns: 1fr !important;
    }
    .hero-title {
      font-size: 2.2rem !important;
    }
    .section-title {
      font-size: 1.6rem !important;
    }
  }
`;

function App() {
  return (
    <Router>
      <style>{globalStyle}</style>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/employer-services" element={<EmployerServices />} />
            <Route path="/candidate-center" element={<CandidateCenter />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/expertise/:specialty" element={<ExpertisePage />} />
            {/* Legacy routes */}
            <Route path="/accounting-finance" element={<ExpertisePage />} />
            <Route path="/administrative" element={<ExpertisePage />} />
            <Route path="/legal" element={<ExpertisePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
