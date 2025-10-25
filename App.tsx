import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './HomePage';
import LostAndFoundPage from './LostAndFoundPage';
import EventsPage from './EventsPage';
import FeedbackPage from './FeedbackPage';
import ClubsPage from './ClubsPage';
import AuthModal from './components/AuthModal';

type AuthMode = 'login' | 'signup';

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
};

const AppContent: React.FC = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');

  const handleOpenAuthModal = (mode: AuthMode) => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleCloseAuthModal = () => {
    setIsAuthModalOpen(false);
  };
  
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Header 
        onLoginClick={() => handleOpenAuthModal('login')} 
        onSignupClick={() => handleOpenAuthModal('signup')} 
      />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lost-and-found" element={<LostAndFoundPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/clubs" element={<ClubsPage />} />
        </Routes>
      </main>
      <Footer />
      {isAuthModalOpen && (
        <AuthModal 
          initialMode={authMode} 
          onClose={handleCloseAuthModal} 
        />
      )}
    </div>
  );
};

export default App;
