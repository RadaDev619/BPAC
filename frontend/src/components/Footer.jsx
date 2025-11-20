import React from 'react';
import { Link } from 'react-router-dom';
import petLogo from '../assets/pet-logo.png';

const Footer = () => {
  return (
    <footer className="bg-white py-8">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-16">
        {/* Left Column */}
        <div className="flex flex-col items-start space-y-4 md:w-1/3">
          {/* Logo */}
          <div className="relative w-16 h-16 rounded-full overflow-hidden group">
            <img 
              src={petLogo} 
              alt="Pet Logo" 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[#FFD92F]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <p className="text-sm text-gray-600">Adopting pets made easy</p>
        </div>

        {/* Center Column */}
        <div className="flex flex-col md:flex-row justify-between md:w-1/3 md:space-x-8">
          <nav className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
            {['About', 'Adopt', 'My Pet'].map((link) => (
              <Link 
                key={link}
                to={link === 'Adopt' ? '/adopt' : link.toLowerCase()}
                className="text-gray-700 hover:text-[#FFD92F] transition-colors duration-300"
              >
                {link}
              </Link>
            ))}
          </nav>

        </div>

        {/* Right Column */}
        <div className="flex flex-col md:flex-row justify-between md:w-1/3 md:space-x-8">
          <div className="flex flex-col space-y-2">
            <p className="font-semibold text-sm text-gray-700">Contact Us</p>
            <a href="mailto:info@adoptapet.com" className="text-gray-500 hover:text-[#FFD92F] transition-colors duration-300">
              info@adoptapet.com
            </a>
            <a href="tel:+1234567890" className="text-gray-500 hover:text-[#FFD92F] transition-colors duration-300">
              +1 (234) 567-8900
            </a>
          </div>
          <div className="flex flex-col space-y-2">
            <p className="font-semibold text-sm text-gray-700">Address</p>
            <p className="text-gray-500">123 Adoption Ave, Cityville, CA 90210</p>
          </div>
        </div>
      </div>
      <div className="mt-8 border-t border-gray-200 pt-4 text-center text-xs text-gray-500">
        &copy; 2025 AdoptAPet. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;