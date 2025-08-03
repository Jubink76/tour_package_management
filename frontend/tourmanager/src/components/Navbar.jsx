import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          
          {/* Logo and App Name */}
          <Link to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Travel App Logo" className="h-10 w-auto object-contain" />
            <span className="text-xl sm:text-2xl font-bold text-gray-800">Travel App</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="text-gray-600 hover:text-yellow-500 transition-colors duration-200">Home</Link>
            <Link to="/packages" className="text-gray-600 hover:text-yellow-500 transition-colors duration-200">Packages</Link>
            <Link to="/contact" className="text-gray-600 hover:text-yellow-500 transition-colors duration-200">Contact</Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 focus:outline-none"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <Link to="/" className="block px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors duration-200">Home</Link>
            <Link to="/packages" className="block px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors duration-200">Packages</Link>
            <Link to="/contact" className="block px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors duration-200">Contact</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
