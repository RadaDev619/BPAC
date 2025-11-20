import React, { useEffect, useState } from 'react';
import { PawPrint, Calendar, Phone, MapPin, Clock, Menu, X } from 'lucide-react';

const VetHeroBanner = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Our Team', href: '#team' },
    { name: 'Resources', href: '#resources' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-50 to-teal-50">
      {/* Top Info Bar */}
      <div className="bg-teal-700 text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-2 md:mb-0">
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-1" />
              <span>Emergency: (555) 123-4567</span>
            </div>
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              <span>123 Pet Care Ave, Veterinary City</span>
            </div>
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            <span>Mon-Fri: 8am-7pm | Sat: 9am-4pm | Sun: Emergency Only</span>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className={`fixed top-10 left-0 right-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <PawPrint className="w-8 h-8 text-teal-600" />
              <span className="ml-2 text-2xl font-bold text-teal-800">Paws & Claws Veterinary</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-medium transition-colors duration-200 ${scrollY > 50 ? 'text-teal-700 hover:text-teal-500' : 'text-white hover:text-teal-100'}`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#appointment"
                className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200"
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className={`focus:outline-none ${scrollY > 50 ? 'text-teal-700' : 'text-white'}`}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className={`px-2 pt-2 pb-3 space-y-1 ${scrollY > 50 ? 'bg-white' : 'bg-teal-700/90'}`}>
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`block px-3 py-2 rounded-md font-medium transition-colors duration-200 ${scrollY > 50 ? 'text-teal-700 hover:bg-teal-50' : 'text-white hover:bg-teal-600/50'}`}
                    onClick={toggleMenu}
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#appointment"
                  className="block px-3 py-2 bg-teal-600 text-white rounded-md font-medium text-center"
                  onClick={toggleMenu}
                >
                  Book Now
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-100 ease-out"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&q=80&w=1974")',
          transform: `translateY(${Math.min(scrollY * 0.3, 200)}px) scale(1.1)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/40 to-teal-700/50" />
      </div>

      {/* Content */}
      <div className="relative h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-32">
        <div
          className="text-center max-w-5xl mx-auto space-y-8"
          style={{ transform: `translateY(${Math.min(scrollY * -0.15, 100)}px)` }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            <span className="block">Exceptional Care</span>
            <span className="block text-teal-200">for Your Beloved Pets</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Our experienced veterinary team provides compassionate, comprehensive care to keep your pets healthy and happy at every stage of life.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mt-10">
            <a
              href="#appointment"
              className="group bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg text-base sm:text-lg font-semibold 
                transform transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Schedule an Appointment
            </a>
            <a
              href="tel:5551234567"
              className="group bg-white hover:bg-gray-100 text-teal-700 px-6 py-3 sm:px-8 sm:py-4 rounded-lg text-base sm:text-lg font-semibold 
                transform transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Emergency Call
            </a>
          </div>
        </div>
      </div>

      {/* Features Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm py-4 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center p-4">
              <PawPrint className="w-8 h-8 text-teal-600 mb-2" />
              <h3 className="font-semibold text-teal-800">Preventive Care</h3>
              <p className="text-sm text-gray-600">Regular checkups to keep pets healthy</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <svg className="w-8 h-8 text-teal-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <h3 className="font-semibold text-teal-800">Advanced Diagnostics</h3>
              <p className="text-sm text-gray-600">State-of-the-art equipment for accurate diagnosis</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <svg className="w-8 h-8 text-teal-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <h3 className="font-semibold text-teal-800">Surgical Services</h3>
              <p className="text-sm text-gray-600">Expert surgical care with compassion</p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {Q
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default VetHeroBanner;