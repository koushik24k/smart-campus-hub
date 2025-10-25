
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold text-white"><span className="text-indigo-400">KLH</span>Hub</h3>
            <p className="text-gray-500 mt-1">Simplifying Campus Life.</p>
          </div>
          <div className="flex space-x-6 text-gray-400">
            <a href="#" className="hover:text-indigo-400 transition-colors">About</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Contact Us</a>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} KLH Smart Campus Hub. All Rights Reserved.</p>
          <p className="text-sm mt-1">Hosted with ❤️ on Render.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
