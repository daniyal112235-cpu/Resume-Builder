import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './src/pages/Home';
import { Builder } from './src/pages/Builder';
import { Pricing } from './src/pages/Pricing';
import { Templates } from './src/pages/Templates';
import { CoverLetters } from './src/pages/CoverLetters';
import { CoverLetterBuilder } from './src/pages/CoverletterBuilder';
import { ResumeProvider } from './store/useResumeStore';
import { AuthProvider } from './store/useAuthStore';
import { LoginPage } from './src/pages/LoginPage';
import { RegisterPage } from './src/pages/RegisterPage';
import { DashboardPage } from './src/pages/DashboardPage';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <ResumeProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/builder" element={<Builder />} />
                <Route path="/cover-letter-builder" element={<CoverLetterBuilder />} />
                <Route path="/templates" element={<Templates />} />
                <Route path="/cover-letters" element={<CoverLetters />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ResumeProvider>
    </AuthProvider>
  );
};

export default App;