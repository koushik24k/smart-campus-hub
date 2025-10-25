import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  onLoginClick: () => void;
  onSignupClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLoginClick, onSignupClick }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white tracking-wider cursor-pointer">
          <span className="text-indigo-400">KLH</span>Hub
        </Link>
        {isAuthenticated && (
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/events" className={`text-gray-300 hover:text-indigo-400 transition-colors duration-300 ${location.pathname === '/events' ? 'text-indigo-400 font-semibold' : ''}`}>Events</Link>
            <Link to="/clubs" className={`text-gray-300 hover:text-indigo-400 transition-colors duration-300 ${location.pathname === '/clubs' ? 'text-indigo-400 font-semibold' : ''}`}>Clubs</Link>
            <Link to="/lost-and-found" className={`text-gray-300 hover:text-indigo-400 transition-colors duration-300 ${location.pathname === '/lost-and-found' ? 'text-indigo-400 font-semibold' : ''}`}>Lost & Found</Link>
            <Link to="/feedback" className={`text-gray-300 hover:text-indigo-400 transition-colors duration-300 ${location.pathname === '/feedback' ? 'text-indigo-400 font-semibold' : ''}`}>Feedback</Link>
          </nav>
        )}
        <div className="flex items-center space-x-4">
          {isAuthenticated && user ? (
            <div className="relative">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-full transition-colors"
              >
                <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-white font-medium hidden sm:inline">{user.name}</span>
                <span className="text-xs text-gray-400 hidden md:inline">({user.role})</span>
              </button>
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-700">
                    <p className="text-white font-medium">{user.name}</p>
                    <p className="text-gray-400 text-xs">{user.email}</p>
                    <p className="text-indigo-400 text-xs mt-1 capitalize">{user.role}</p>
                  </div>
                  <button 
                    onClick={() => { logout(); setShowUserMenu(false); }}
                    className="w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button onClick={onLoginClick} className="hidden sm:block text-white font-medium hover:text-indigo-300 transition-colors">Log In</button>
              <button onClick={onSignupClick} className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-500 transition-all duration-300 transform hover:scale-105 shadow-md">
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
