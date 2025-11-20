import React, { useState } from 'react';
import { Heart, Medal, Star, PawPrint, MapPin, Calendar, Filter, Info as InfoIcon, ChevronLeft, ChevronRight, Camera, Share2 } from 'lucide-react';

// Fallback image in case any URL fails
const fallbackImage = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=200&h=200";

// Array of valid Unsplash image URLs for pets
const petImages = [
  "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=200&h=200",
  "https://images.unsplash.com/photo-1596854407944-bf87f6fdd7e7?auto=format&fit=crop&q=80&w=200&h=200",
];

function Info() {
  const [adoptionFilter, setAdoptionFilter] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedPet, setSelectedPet] = useState(null);
  const [isLiked, setIsLiked] = useState({});

  const featuredPet = {
    id: 'WTS245',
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
    adoptionStatus: "Available",
    description: "Bulldogs are known for their muscular build, wrinkled face, and affectionate personality. Despite their tough appearance, they are gentle, friendly, and great companions for families and individuals.",
    images: [
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400"
    ]
  };

  const allPets = Array(12)
    .fill(null)
    .map((_, i) => ({
      id: i + 1,
      name: `Pet ${i + 1}`,
      image: petImages[i] || fallbackImage,
      type: i % 2 === 0 ? "Dog" : "Cat",
      isAdopted: i < 4,
      age: `${i + 1} years old`,
      location: "San Francisco, CA",
      description: "A lovely pet looking for a forever home.",
      likes: Math.floor(Math.random() * 1000) + 500,
      traits: ["Friendly", "Playful", "Trained"],
    }));

  const filteredPets = allPets.filter((pet) => {
    if (adoptionFilter === 'adopted') return pet.isAdopted;
    if (adoptionFilter === 'available') return !pet.isAdopted;
    return true;
  });

  const handleImageNavigation = (direction) => {
    setActiveImage(prev => {
      if (direction === 'prev') {
        return prev === 0 ? featuredPet.images.length - 1 : prev - 1;
      } else {
        return prev === featuredPet.images.length - 1 ? 0 : prev + 1;
      }
    });
  };

  const toggleLike = (petId) => {
    setIsLiked(prev => ({
      ...prev,
      [petId]: !prev[petId]
    }));
  };

  return (
    <div className="bg-gradient-to-b from-white to-blue-50 min-h-screen px-4 py-8">
      <div className="container mx-auto max-w-7xl">
        {/* Featured Pet Profile */}
        <div className="mb-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Gallery Section */}
            <div className="p-6">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 group">
                <img
                  src={featuredPet.images[activeImage]}
                  alt={featuredPet.name}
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
                  <span>{activeImage + 1}/{featuredPet.images.length}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {featuredPet.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`aspect-square rounded-xl overflow-hidden ring-2 transition-all duration-300 hover:ring-blue-500 ${
                      activeImage === index ? 'ring-blue-500 scale-[0.95]' : 'ring-gray-200'
                    }`}
                  >
                    <img 
                      src={image} 
                      alt={`${featuredPet.name} ${index + 1}`} 
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Pet Information Section */}
            <div className="p-6 lg:pr-8">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold text-gray-900 group">
                  {featuredPet.name}
                  <div className="h-1 w-0 group-hover:w-full bg-blue-500 transition-all duration-300" />
                </h1>
                <span className="px-4 py-2 bg-orange-100 text-orange-600 rounded-full font-medium animate-pulse">
                  {featuredPet.adoptionStatus}
                </span>
              </div>

              <div className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 group">
                    <label className="text-sm text-gray-500">Pet ID</label>
                    <p className="font-medium group-hover:text-blue-600 transition-colors">{featuredPet.id}</p>
                  </div>
                  <div className="space-y-2 group">
                    <label className="text-sm text-gray-500">Breed</label>
                    <p className="font-medium group-hover:text-blue-600 transition-colors">{featuredPet.breed}</p>
                  </div>
                  <div className="space-y-2 group">
                    <label className="text-sm text-gray-500">Age</label>
                    <p className="font-medium group-hover:text-blue-600 transition-colors">{featuredPet.age}</p>
                  </div>
                  <div className="space-y-2 group">
                    <label className="text-sm text-gray-500">Gender</label>
                    <p className="font-medium group-hover:text-blue-600 transition-colors">{featuredPet.gender}</p>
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
                      <span>{featuredPet.medicalHistory.healthIssues}</span>
                    </div>
                  </div>
                </div>

                {/* Shelter Location */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Shelter Location</h3>
                  <div className="flex items-center gap-2 text-gray-600 group hover:text-blue-600 transition-colors duration-300">
                    <MapPin className="w-5 h-5 group-hover:animate-bounce" />
                    <span>{featuredPet.shelterLocation}</span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">About</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {featuredPet.description}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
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

        {/* Pets Explorer Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
            <div className="flex items-center gap-2">
              <h3 className="text-2xl font-semibold text-gray-800">Explore Pets</h3>
              <Star className="w-5 h-5 text-yellow-500 animate-spin-slow" />
            </div>

            <div className="relative">
              <select
                value={adoptionFilter}
                onChange={(e) => setAdoptionFilter(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-full px-6 py-3 pr-12 focus:outline-none focus:border-blue-500 cursor-pointer hover:bg-gray-50 transition-colors duration-300"
              >
                <option value="all">All Pets</option>
                <option value="adopted">Adopted</option>
                <option value="available">Available for Adoption</option>
              </select>
              <Filter className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredPets.map((pet) => (
              <div
                key={pet.id}
                onMouseEnter={() => setHoveredCard(pet.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-500 ${
                  hoveredCard === pet.id ? 'scale-[1.02] shadow-xl' : 'hover:-translate-y-2'
                }`}
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pet.image}
                    alt={pet.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => (e.target.src = fallbackImage)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Likes */}
                  <button
                    onClick={() => toggleLike(pet.id)}
                    className="absolute bottom-4 left-4 flex items-center gap-2 text-white"
                  >
                    <Heart
                      className={`w-5 h-5 transition-all duration-300 ${
                        isLiked[pet.id] ? 'fill-red-500 stroke-red-500 scale-110' : 'stroke-white hover:scale-110'
                      }`}
                    />
                    <span className="font-medium">{pet.likes + (isLiked[pet.id] ? 1 : 0)}</span>
                  </button>

                  {/* Enhanced Adoption Status */}
                  {pet.isAdopted && (
                    <div className="absolute top-2 right-2 bg-green-400 text-white text-sm font-semibold px-4 py-1.5 rounded-full border border-green-200 shadow-md shadow-green-300 animate-glow">
                      Adopted
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                      {pet.name}
                    </h4>
                    <span className="text-blue-600 font-medium">{pet.age}</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{pet.location}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {pet.traits.map((trait, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors duration-300"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-600 text-sm mb-6 line-clamp-2 group-hover:text-gray-900 transition-colors duration-300">
                    {pet.description}
                  </p>

                  <button className="w-full bg-gray-50 text-gray-800 py-3 rounded-xl font-medium hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-[1.02]">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Info;