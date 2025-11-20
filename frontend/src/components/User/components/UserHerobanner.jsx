import React, { useState, useEffect } from 'react';
import { Heart, Clock, Phone, Mail, PawPrint, Search, Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UserHerobanner = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activePetType, setActivePetType] = useState('dogs');

  const petTypes = [
    { id: 'dogs', label: 'Dogs', emoji: '🐕' },
    { id: 'cats', label: 'Cats', emoji: '🐈' },
    { id: 'rabbits', label: 'Rabbits', emoji: '🐇' },
    { id: 'birds', label: 'Birds', emoji: '🦜' },
  ];

  const logout = () => {
    // Clear session storage or perform logout logic
    sessionStorage.removeItem('token');
    // Redirect to login page or home page
    window.location.href = '/login'; // Adjust the path as needed
  }
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Button animation variants
  const buttonVariants = {
    hover: { 
      scale: 1.05, 
      boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.2)",
      transition: { type: "spring", stiffness: 300 }
    },
    tap: { scale: 0.95 },
    pulse: {
      scale: [1, 1.02, 1],
      transition: { repeat: Infinity, duration: 2 }
    }
  };

  // Navbar item animation (removed color change on hover)
  const navItemVariants = {
    hover: { 
      y: -3, 
      transition: { type: "spring", stiffness: 400 }
    }
  };

  return (
    <div className="relative min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-black shadow-lg py-0' : 'bg-white/10 backdrop-blur-sm py-2'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <PawPrint className={`h-8 w-8 ${isScrolled ? 'text-indigo-400' : 'text-white'}`} />
              <span className={`text-xl font-bold ${isScrolled ? 'text-white' : 'text-white'}`}>PawfectMatch</span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'Adopt', 'About', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  variants={navItemVariants}
                  whileHover="hover"
                  href="#"
                  className={`${isScrolled ? 'text-white' : 'text-white'} font-medium transition-colors`}
                  style={{ textShadow: isScrolled ? 'none' : '0 1px 2px rgba(0,0,0,0.2)' }}
                >
                  {item}
                </motion.a>
              ))}
              
              <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
                <motion.a
                  variants={buttonVariants}
                  whileHover="hover"
                  href="tel:+15551234567"
                  className={`flex items-center space-x-1 ${isScrolled ? 'text-white' : 'text-white'} hover:text-indigo-300`}
                >
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </motion.a>
              </div>
            </div>

            {/* CTA Button */}
            <motion.button
              onClick={logout}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              animate="pulse"
              className={`hidden md:flex items-center space-x-2 px-6 py-2 rounded-full shadow-lg transition-all ${
                isScrolled 
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' 
                  : 'bg-white text-indigo-600 hover:bg-gray-100'
              }`}
            >
              <span>Logout</span>
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              className={`md:hidden p-2 rounded-full ${
                isScrolled 
                  ? 'bg-white/20 backdrop-blur-sm text-white' 
                  : 'bg-white/20 backdrop-blur-sm text-white'
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="md:hidden absolute top-16 left-0 w-full bg-black shadow-xl rounded-b-lg overflow-hidden"
            >
              <div className="flex flex-col p-4 space-y-4">
                {['Home', 'Adopt', 'About', 'Contact'].map((item) => (
                  <motion.a
                    key={item}
                    variants={navItemVariants}
                    whileHover="hover"
                    href="#"
                    className="text-white font-medium py-2 transition-colors"
                  >
                    {item}
                  </motion.a>
                ))}
                
                <div className="pt-4 border-t border-gray-700 space-y-3">
                  <motion.a
                    variants={buttonVariants}
                    whileHover="hover"
                    href="tel:+15551234567"
                    className="flex items-center space-x-2 text-white hover:text-indigo-300"
                  >
                    <Phone className="h-4 w-4" />
                    <span>+1 (555) 123-4567</span>
                  </motion.a>
                  <motion.a
                    variants={buttonVariants}
                    whileHover="hover"
                    href="mailto:contact@pawfectmatch.com"
                    className="flex items-center space-x-2 text-white hover:text-indigo-300"
                  >
                    <Mail className="h-4 w-4" />
                    <span>contact@pawfectmatch.com</span>
                  </motion.a>
                  <div className="flex items-center space-x-2 text-white">
                    <Clock className="h-4 w-4" />
                    <span>Open 9:00 - 18:00</span>
                  </div>
                </div>
                
                <motion.button
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  animate="pulse"
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-full shadow-lg mt-4"
                >
                  Find Your Pet
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <div className="relative h-screen overflow-hidden">
        {/* Background with floating pets */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 to-purple-900/30 z-10" />
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            className="absolute inset-0 overflow-hidden"
          >
            {['🐕', '🐈', '🐇', '🦜'].map((pet, i) => (
              <motion.div
                key={i}
                initial={{ 
                  y: Math.random() * 100 - 50,
                  x: Math.random() * 100 - 50,
                  rotate: Math.random() * 360
                }}
                animate={{
                  y: [null, Math.random() * 100 - 50],
                  x: [null, Math.random() * 100 - 50],
                  rotate: [null, Math.random() * 360]
                }}
                transition={{
                  duration: 15 + Math.random() * 10,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="absolute text-6xl opacity-70"
                style={{
                  top: `${10 + Math.random() * 80}%`,
                  left: `${10 + Math.random() * 80}%`,
                }}
              >
                {pet}
              </motion.div>
            ))}
          </motion.div>
          
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2098&q=80')",
              backgroundPosition: "center top",
            }}
          />
        </div>

        {/* Main Content */}
        <div className="relative h-full flex items-center z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Content */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.div 
                  variants={buttonVariants}
                  whileHover="hover"
                  className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6 border border-white/30"
                >
                  <span className="text-sm font-medium">🐾 Adopt, don't shop</span>
                </motion.div>

                <motion.h1
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
                  style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
                >
                  Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">Purrfect</span> Companion
                </motion.h1>

                <motion.p
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-xl text-gray-100 mb-8 leading-relaxed max-w-lg"
                  style={{ textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}
                >
                  Over 1,000 pets waiting for their forever homes. Browse our shelter and discover your new best friend today.
                </motion.p>

                {/* Pet Type Selector */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mb-8"
                >
                  <div className="flex flex-wrap gap-2">
                    {petTypes.map((pet) => (
                      <motion.button
                        key={pet.id}
                        variants={buttonVariants}
                        whileHover="hover"
                        whileTap="tap"
                        onClick={() => setActivePetType(pet.id)}
                        className={`px-4 py-2 rounded-full flex items-center space-x-2 transition-all ${
                          activePetType === pet.id 
                            ? 'bg-white text-indigo-600 shadow-lg' 
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        <motion.span 
                          animate={{ rotate: activePetType === pet.id ? [0, 10, -10, 0] : 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-xl"
                        >
                          {pet.emoji}
                        </motion.span>
                        <span>{pet.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <motion.button
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    animate="pulse"
                    className="group bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Heart className="h-5 w-5 text-white" />
                    </motion.div>
                    <span className="font-semibold">Browse Pets</span>
                  </motion.button>

                  <motion.button
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg"
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <PawPrint className="h-5 w-5" />
                    </motion.div>
                    <span className="font-semibold">How Adoption Works</span>
                  </motion.button>
                </motion.div>
              </motion.div>

              {/* Right Column - Stats Card */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="hidden lg:block"
              >
                <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 shadow-2xl max-w-md ml-auto">
                  <h3 className="text-2xl font-bold text-white mb-6">Our Impact</h3>
                  
                  <div className="space-y-6">
                    {/* Adoption Stat */}
                    <motion.div 
                      whileHover={{ y: -2, scale: 1.02 }}
                      className="flex items-start group cursor-pointer"
                    >
                      <motion.div 
                        className="bg-indigo-500/20 p-3 rounded-lg mr-4 group-hover:bg-indigo-500/40 transition"
                        whileHover={{ rotate: 360, transition: { duration: 0.5 } }}
                      >
                        <Heart className="h-6 w-6 text-indigo-300" />
                      </motion.div>
                      <div>
                        <h4 className="text-white font-semibold text-lg">1,200+</h4>
                        <p className="text-gray-200">Happy Adoptions</p>
                      </div>
                    </motion.div>
                    
                    {/* Pets Waiting Stat */}
                    <motion.div 
                      whileHover={{ y: -2, scale: 1.02 }}
                      className="flex items-start group cursor-pointer"
                    >
                      <motion.div 
                        className="bg-purple-500/20 p-3 rounded-lg mr-4 group-hover:bg-purple-500/40 transition"
                        whileHover={{ rotate: 360, transition: { duration: 0.5 } }}
                      >
                        <PawPrint className="h-6 w-6 text-purple-300" />
                      </motion.div>
                      <div>
                        <h4 className="text-white font-semibold text-lg">300+</h4>
                        <p className="text-gray-200">Pets Currently Waiting</p>
                      </div>
                    </motion.div>
                    
                    {/* Vet Support Stat */}
                    <motion.div 
                      whileHover={{ y: -2, scale: 1.02 }}
                      className="flex items-start group cursor-pointer"
                    >
                      <motion.div 
                        className="bg-pink-500/20 p-3 rounded-lg mr-4 group-hover:bg-pink-500/40 transition"
                        whileHover={{ rotate: 360, transition: { duration: 0.5 } }}
                      >
                        <Clock className="h-6 w-6 text-pink-300" />
                      </motion.div>
                      <div>
                        <h4 className="text-white font-semibold text-lg">24/7</h4>
                        <p className="text-gray-200">Veterinary Support</p>
                      </div>
                    </motion.div>
                  </div>
                  
                  <motion.button
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    animate="pulse"
                    className="mt-8 w-full bg-white text-indigo-600 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-gray-100 transition"
                  >
                    <span>See Success Stories</span>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </motion.div>
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-white flex flex-col items-center cursor-pointer"
            onClick={() => window.scrollBy({ top: window.innerHeight - 100, behavior: 'smooth' })}
          >
            <span className="text-sm mb-2" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-1">
              <motion.div 
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1.5 h-1.5 bg-white rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default UserHerobanner;