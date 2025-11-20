import React, { useState, useEffect, useRef, use } from 'react';
import { Menu, X, PawPrint, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const notificationRef = useRef(null);

  const navigate = useNavigate();
  const handleSignIn = () => {
    navigate('/login');
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
        setIsNotificationOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationOpen(false);
      }
    };
    if (isNotificationOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isNotificationOpen]);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Shop', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'About', href: '#' },
  ];

  const notifications = [
    { id: 1, message: 'Your application for "Buddy" the Husky is approved!', time: '1h ago', status: 'approved', petName: 'Buddy' },
    { id: 2, message: 'New husky pup "Snow" available for adoption', time: '3h ago', status: 'new', petName: 'Snow' },
    { id: 3, message: 'Adoption pending for "Luna" the Husky', time: '1d ago', status: 'pending', petName: 'Luna' },
  ];

  const getStatusStyles = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'new': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ease-out ${isScrolled ? 'bg-white/90 shadow-md py-3' : 'bg-gradient-to-b from-gray-100/80 to-transparent py-5'}`}>
      {/* Inline Styles */}
      <style jsx>{`
        @keyframes pawPulse {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.1) rotate(5deg); }
        }

        @keyframes slideIn {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-paw-pulse { animation: pawPulse 2s ease-in-out infinite; }
        .animate-slide-in { animation: slideIn 0.5s ease-out forwards; }
        .hover-grow { transition: transform 0.3s ease, color 0.3s ease; }
        .hover-grow:hover { transform: scale(1.05); }
        .hover-line { position: relative; }
        .hover-line::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #f59e0b;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }
        .hover-line:hover::after { transform: scaleX(1); }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <PawPrint className="h-7 w-7 sm:h-9 sm:w-9 text-yellow-600 animate-paw-pulse" />
              <div className="absolute inset-0 bg-yellow-400/20 blur-lg rounded-full scale-125 group-hover:scale-150 transition-all duration-500" />
            </div>
            <span className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-amber-500">
             BPac
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-yellow-600 hover-grow hover-line text-base lg:text-lg font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Icons */}
          <div className="hidden md:flex items-center space-x-5 lg:space-x-8">
            <div className="relative" ref={notificationRef}>
              <button
                className="relative group p-2"
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              >
                <Bell className="h-6 w-6 text-gray-600 hover:text-yellow-600 transition-colors duration-300" />
                <span className="absolute -top-2 -right-2 h-5 w-5 bg-yellow-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">{notifications.length}</span>
              </button>

              {/* Notification Dropdown */}
              {isNotificationOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-lg border border-yellow-100 overflow-hidden animate-slide-in">
                  <div className="p-4 bg-yellow-50 flex justify-between items-center">
                    <h3 className="text-sm font-semibold text-yellow-800">Husky Updates</h3>
                    <PawPrint className="h-5 w-5 text-yellow-600 animate-paw-pulse" />
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className="p-4 hover:bg-yellow-50 transition-colors duration-200 border-b border-yellow-100 last:border-b-0"
                      >
                        <div className="flex items-start space-x-3">
                          <div className="flex-1">
                            <p className="text-sm text-gray-700">
                              <span className="font-semibold text-yellow-700">{notification.petName}</span>: {notification.message}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <p className="text-xs text-gray-500">{notification.time}</p>
                              <span className={`text-xs px-2 py-1 rounded-full ${getStatusStyles(notification.status)}`}>
                                {notification.status.charAt(0).toUpperCase() + notification.status.slice(1)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 flex justify-between border-t border-yellow-100 bg-yellow-50">
                    <button className="text-sm text-yellow-600 hover:bg-yellow-100 px-3 py-1 rounded transition-colors duration-200">
                      View All
                    </button>
                    <button className="text-sm text-yellow-600 hover:bg-yellow-100 px-3 py-1 rounded transition-colors duration-200">
                      Clear
                    </button>
                  </div>
                </div>
              )}
            </div>
            <button onClick={handleSignIn} className="bg-yellow-600 text-white px-5 lg:px-7 py-2.5 rounded-full hover:bg-yellow-700 hover:shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-all duration-300 text-base lg:text-lg font-semibold">
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 group relative"
            aria-label="Toggle menu"
          >
            <div className="w-7 h-7 relative">
              <Menu className={`h-7 w-7 text-gray-600 absolute transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100'}`} />
              <X className={`h-7 w-7 text-yellow-600 absolute transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 rotate-90'}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden transition-all duration-500 ease-in-out overflow-hidden ${
            isMobileMenuOpen ? 'max-h-[450px] opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
          }`}
        >
          <div className="py-6 space-y-6 bg-white/95 rounded-2xl shadow-lg px-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-gray-700 hover:text-yellow-600 hover:translate-x-3 transition-all duration-300 text-lg font-semibold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center justify-around pt-6 border-t border-yellow-100">
              <button
                className="relative group p-3"
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              >
                <Bell className="h-7 w-7 text-gray-600 hover:text-yellow-600 transition-colors duration-300" />
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-yellow-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">{notifications.length}</span>
              </button>
            </div>
            <button className="w-full bg-yellow-600 text-white px-6 py-3 rounded-full hover:bg-yellow-700 hover:shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-all duration-300 text-lg font-semibold">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;