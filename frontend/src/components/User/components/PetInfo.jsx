
import React, { useState } from 'react';
import { Heart, Medal, Star, PawPrint, MapPin, Calendar, Filter, Info as InfoIcon, ChevronLeft, ChevronRight, Camera, Share2 } from 'lucide-react';

// Fallback image in case the pet image URL fails
const fallbackImage = "https://placekitten.com/400/500"; // Or use a more generic placeholder

// Receive the selected pet data and the onAdoptNow callback as props
function PetInfo({ pet, onAdoptNow }) { // Added onAdoptNow prop
  // If no pet is selected (passed as prop), don't render anything
  if (!pet) {
    return null;
  }

  // Use the image URL from the pet prop. Handle potential missing URL.
  const imageUrl = pet.imageUrl ? `http://localhost:3000${pet.imageUrl}` : fallbackImage;

  // Since we only have one image URL from the prop, we simplify the gallery
  // No need for activeImage state or navigation for a single image

  // Placeholder for medical history and other details if not available in the pet prop
  const medicalHistory = pet.medicalHistory || {
    vaccinated: pet.vaccinated !== undefined ? pet.vaccinated : 'N/A', // Assuming these might exist directly on pet
    dewormed: pet.dewormed !== undefined ? pet.dewormed : 'N/A',
    healthIssues: pet.healthIssues || "No specific health issues listed"
  };
  const gender = pet.gender || 'N/A';
  const adoptionStatus = pet.status; // Assuming this might come from pet data

  // Handler for the Adopt Now button click
  const handleAdoptClick = () => {
    if (onAdoptNow) {
      onAdoptNow(pet); // Call the callback passed from UserHome with the pet data
    }
  };

  return (
    <div className="bg-gradient-to-b from-white to-blue-50 min-h-screen px-4 py-8">
      <div className="container mx-auto max-w-7xl">
        {/* Display Selected Pet Profile */}
        <div className="mb-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Section (Simplified for single image) */}
            <div className="p-6">
              <div className="relative aspect-square rounded-2xl overflow-hidden group">
                <img
                  src={imageUrl}
                  alt={pet.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => { e.target.onerror = null; e.target.src=fallbackImage; }} // Handle image load error
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Optional: Add overlay elements if needed for single image view */}
              </div>
              {/* Removed thumbnail grid as we only have one image */}
            </div>

            {/* Pet Information Section - Using data from 'pet' prop */}
            <div className="p-6 lg:pr-8">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold text-gray-900 group">
                  {pet.name}
                  <div className="h-1 w-0 group-hover:w-full bg-blue-500 transition-all duration-300" />
                </h1>
                <span className="px-4 py-2 bg-orange-100 text-orange-600 rounded-full font-medium">
                  {adoptionStatus.toUpperCase()}
                </span>
              </div>

              <div className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 group">
                    <label className="text-sm text-gray-500">Pet ID</label>
                    <p className="font-medium group-hover:text-blue-600 transition-colors">{pet.id || 'N/A'}</p>
                  </div>
                  <div className="space-y-2 group">
                    <label className="text-sm text-gray-500">Breed</label>
                    <p className="font-medium group-hover:text-blue-600 transition-colors">{pet.breed || 'N/A'}</p>
                  </div>
                  <div className="space-y-2 group">
                    <label className="text-sm text-gray-500">Age</label>
                    <p className="font-medium group-hover:text-blue-600 transition-colors">{pet.age || 'N/A'}</p>
                  </div>
                  <div className="space-y-2 group">
                    <label className="text-sm text-gray-500">Gender</label>
                    <p className="font-medium group-hover:text-blue-600 transition-colors">{gender}</p>
                  </div>
                </div>

                {/* Medical History */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Medical History</h3>
                  <div className="bg-green-50 text-green-700 px-4 py-3 rounded-xl space-y-2">
                    <div className="flex items-center gap-2 hover:translate-x-2 transition-transform duration-300">
                      <InfoIcon className="w-4 h-4" />
                      <span>Vaccinated: {medicalHistory.vaccinated === true ? 'Yes' : medicalHistory.vaccinated === false ? 'No' : 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2 hover:translate-x-2 transition-transform duration-300">
                      <InfoIcon className="w-4 h-4" />
                      <span>Dewormed: {medicalHistory.dewormed === true ? 'Yes' : medicalHistory.dewormed === false ? 'No' : 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-amber-600 hover:translate-x-2 transition-transform duration-300">
                      <InfoIcon className="w-4 h-4" />
                      <span>{medicalHistory.healthIssues}</span>
                    </div>
                  </div>
                </div>

                {/* Shelter Location */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Location</h3>
                  <div className="flex items-center gap-2 text-gray-600 group hover:text-blue-600 transition-colors duration-300">
                    <MapPin className="w-5 h-5 group-hover:animate-bounce" />
                    <span>{pet.location || 'Location not specified'}</span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">About</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {pet.description || 'No description available.'}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  {/* Updated Adopt Now button to call handleAdoptClick */}
                  <button 
                    onClick={handleAdoptClick} 
                    className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                    Adopt Now
                  </button>
                  <button className="flex items-center justify-center w-12 h-12 rounded-xl border-2 border-gray-200 hover:border-red-500 hover:bg-red-50 transition-all duration-300 group">
                    <Heart className="w-6 h-6 text-gray-400 group-hover:text-red-500 group-hover:scale-110 transition-transform duration-300" />
                  </button>
                  <button className="flex items-center justify-center w-12 h-12 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 group">
                    <Share2 className="w-6 h-6 text-gray-400 group-hover:text-blue-500 group-hover:rotate-12 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PetInfo;

