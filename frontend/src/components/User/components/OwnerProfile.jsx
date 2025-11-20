import React, { useState } from 'react';
import { Heart, MapPin, ChevronLeft, ChevronRight, Camera, Share2, Info as InfoIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Fallback images
const fallbackUserImage = "https://via.placeholder.com/150?text=User";
const fallbackPetImage = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=200&h=200";

const initialUserProfile = {
  name: "Jigne Dorji",
  cid: "119XX-XXXXXX",
  contactNumber: "+975-17XXXXXX",
  email: "jigmedorji@example.com",
  profilePicture: fallbackUserImage,
};

const initialPet = {
  id: "WTS245",
  name: "Bulley",
  breed: "Bulldog",
  age: "3 Years",
  gender: "Male",
  medicalHistory: {
    vaccinated: true,
    dewormed: true,
    healthIssues: "Mild breathing issues (common in Bulldogs)"
  },
  shelterLocation: "Zeus Nakuli dog shelter, Thimphu",
  adoptionStatus: "Adopted",
  description: "Bulldogs are known for their muscular build, wrinkled face, and affectionate personality. Despite their tough appearance, they are gentle, friendly, and great companions for families and individuals.",
  images: [
    "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400"
  ]
};

function OwnerProfile() {
  const [userProfile, setUserProfile] = useState(initialUserProfile);
  const [ownedPet] = useState(initialPet);
  const [hoveredTopLeft, setHoveredTopLeft] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setUserProfile(prev => ({ ...prev, profilePicture: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (field, value) => {
    setUserProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleImageNavigation = (direction) => {
    setActiveImage(prev => {
      if (direction === 'prev') {
        return prev === 0 ? ownedPet.images.length - 1 : prev - 1;
      } else {
        return prev === featuredPet.images.length - 1 ? 0 : prev + 1;
      }
    });
  };

  const toggleLike = () => {
    setIsLiked(prev => !prev);
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateX: 90 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotateX: 0,
      transition: { 
        type: "spring", 
        damping: 20, 
        stiffness: 300,
        duration: 0.5 
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8, 
      rotateX: -90,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div className="relative bg-gradient-to-b from-gray-50 to-blue-50 overflow-hidden min-h-screen">
      {/* Decorative Elements */}
      <motion.div 
        className="absolute top-0 left-0 w-48 h-48 rounded-full -ml-24 -mt-24 bg-[#FFD92F]"
        animate={{ scale: hoveredTopLeft ? 1.1 : 1 }}
        onMouseEnter={() => setHoveredTopLeft(true)}
        onMouseLeave={() => setHoveredTopLeft(false)}
      />

      <div className="container mx-auto max-w-4xl px-4 py-16 relative z-10">
        {/* Profile Section */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-4xl font-bold text-gray-900 tracking-tight">My Profile</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditing(!isEditing)}
              className="bg-[#FFD92F] text-gray-900 px-6 py-2 rounded-full font-semibold shadow-md hover:bg-[#FFD92F]/80 transition-all duration-300 flex items-center gap-2"
            >
              {isEditing ? (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Save
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  Edit
                </>
              )}
            </motion.button>
          </div>
          
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-8 flex flex-col sm:flex-row items-center sm:items-start gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Profile Picture */}
            <div className="relative group">
              <motion.div 
                className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#FFD92F] shadow-lg"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img 
                  src={userProfile.profilePicture} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {isEditing && (
                <label 
                  htmlFor="profile-picture" 
                  className="absolute bottom-0 right-0 p-2 bg-[#FFD92F] rounded-full border-2 border-white cursor-pointer hover:bg-[#FFD92F]/80 transition-all duration-300 shadow-md"
                >
                  <input
                    id="profile-picture"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfilePictureChange}
                  />
                  <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </label>
              )}
            </div>

            {/* Profile Details */}
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(userProfile).map(([key, value]) => 
                  key !== 'profilePicture' && (
                    <motion.div 
                      key={key}
                      className="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                      whileHover={{ y: -2 }}
                    >
                      <label className="text-sm font-medium text-gray-500 block mb-1">
                        {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1').trim()}
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => handleInputChange(key, e.target.value)}
                          className="w-full bg-transparent border-b border-gray-300 focus:border-[#FFD92F] outline-none text-gray-900 font-semibold transition-colors duration-300"
                        />
                      ) : (
                        <p className="text-gray-900 font-semibold">{value}</p>
                      )}
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Pet Section */}
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6 tracking-tight">Pet Owned</h2>
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-8"
            whileHover={{ boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
          >
            <div className="flex flex-col sm:flex-row gap-6">
              <motion.img 
                src={ownedPet.images[0]} 
                alt="Pet" 
                className="w-full sm:w-1/3 h-48 object-cover rounded-lg"
                whileHover={{ scale: 1.05 }}
              />
              <div className="flex-1 space-y-2">
                {Object.entries(ownedPet).map(([key, value]) => 
                  key !== 'images' && key !== 'description' && key !== 'medicalHistory' && key !== 'shelterLocation' && (
                    <div key={key}>
                      <span className="text-sm text-gray-500">{key.charAt(0).toUpperCase() + key.slice(1)}: </span>
                      <span className="font-semibold text-gray-900">{typeof value === 'string' ? value : value.toString()}</span>
                    </div>
                  )
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 bg-[#FFD92F] text-black py-2 px-4 rounded-lg font-semibold"
                  onClick={() => setIsModalOpen(true)}
                >
                  View Details
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Popup Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white rounded-xl p-6 max-w-3xl w-full m-4 relative overflow-hidden max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <motion.div 
                className="absolute top-0 left-0 w-full h-2 bg-[#FFD92F]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5 }}
              />
              
              {/* Featured Pet Profile in Modal */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Image Gallery Section */}
                <div className="p-4">
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 group">
                    <img
                      src={ownedPet.images[activeImage]}
                      alt={ownedPet.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Navigation Buttons */}
                    <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => handleImageNavigation('prev')}
                        className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center hover:bg-white transition-colors duration-200"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        onClick={() => handleImageNavigation('next')}
                        className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center hover:bg-white transition-colors duration-200"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </div>

                    {/* Image Counter */}
                    <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/50 text-white text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Camera className="w-4 h-4" />
                      <span>{activeImage + 1}/{ownedPet.images.length}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {ownedPet.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveImage(index)}
                        className={`aspect-square rounded-xl overflow-hidden ring-2 transition-all duration-300 hover:ring-blue-500 ${
                          activeImage === index ? 'ring-blue-500 scale-[0.95]' : 'ring-gray-200'
                        }`}
                      >
                        <img 
                          src={image} 
                          alt={`${ownedPet.name} ${index + 1}`} 
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pet Information Section */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 group">
                      {ownedPet.name}
                      <div className="h-1 w-0 group-hover:w-full bg-blue-500 transition-all duration-300" />
                    </h1>
                    <span className="px-4 py-2 bg-green-100 text-green-600 rounded-full font-medium">
                      {ownedPet.adoptionStatus}
                    </span>
                  </div>

                  <div className="space-y-6">
                    {/* Basic Information */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2 group">
                        <label className="text-sm text-gray-500">Pet ID</label>
                        <p className="font-medium group-hover:text-blue-600 transition-colors">{ownedPet.id}</p>
                      </div>
                      <div className="space-y-2 group">
                        <label className="text-sm text-gray-500">Breed</label>
                        <p className="font-medium group-hover:text-blue-600 transition-colors">{ownedPet.breed}</p>
                      </div>
                      <div className="space-y-2 group">
                        <label className="text-sm text-gray-500">Age</label>
                        <p className="font-medium group-hover:text-blue-600 transition-colors">{ownedPet.age}</p>
                      </div>
                      <div className="space-y-2 group">
                        <label className="text-sm text-gray-500">Gender</label>
                        <p className="font-medium group-hover:text-blue-600 transition-colors">{ownedPet.gender}</p>
                      </div>
                    </div>

                    {/* Medical History */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900">Medical History</h3>
                      <div className="bg-green-50 text-green-700 px-4 py-3 rounded-xl space-y-2">
                        <div className="flex items-center gap-2 hover:translate-x-2 transition-transform duration-300">
                          <InfoIcon className="w-4 h-4" />
                          <span>Vaccinated</span>
                        </div>
                        <div className="flex items-center gap-2 hover:translate-x-2 transition-transform duration-300">
                          <InfoIcon className="w-4 h-4" />
                          <span>Dewormed</span>
                        </div>
                        <div className="flex items-center gap-2 text-amber-600 hover:translate-x-2 transition-transform duration-300">
                          <InfoIcon className="w-4 h-4" />
                          <span>{ownedPet.medicalHistory.healthIssues}</span>
                        </div>
                      </div>
                    </div>

                    {/* Shelter Location */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900">Shelter Location</h3>
                      <div className="flex items-center gap-2 text-gray-600 group hover:text-blue-600 transition-colors duration-300">
                        <MapPin className="w-5 h-5 group-hover:animate-bounce" />
                        <span>{ownedPet.shelterLocation}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900">About</h3>
                      <p className="text-gray-600 leading-relaxed">
                        {ownedPet.description}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                        Contact Owner
                      </button>
                      <button 
                        onClick={toggleLike}
                        className="flex items-center justify-center w-12 h-12 rounded-xl border-2 border-gray-200 hover:border-red-500 hover:bg-red-50 transition-all duration-300 group"
                      >
                        <Heart 
                          className={`w-6 h-6 transition-all duration-300 ${
                            isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400 group-hover:text-red-500'
                          } group-hover:scale-110`}
                        />
                      </button>
                      <button className="flex items-center justify-center w-12 h-12 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 group">
                        <Share2 className="w-6 h-6 text-gray-400 group-hover:text-blue-500 group-hover:rotate-12 transition-transform duration-300" />
                      </button>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-4 bg-[#FFD92F] text-black py-2 px-4 rounded-lg w-full"
                      onClick={() => setIsModalOpen(false)}
                    >
                      Close
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default OwnerProfile;