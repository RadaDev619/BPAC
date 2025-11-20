import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Heart, MapPin } from 'lucide-react';

// Sample data for pets (keeping 5 cards for testing)
const pets = [
  {
    id: 1,
    name: "Luna",
    age: "2 years",
    breed: "Golden Retriever",
    location: "San Francisco, CA",
    description: "Playful and energetic pup who loves long walks and belly rubs",
    imageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 1240,
  },
  {
    id: 2,
    name: "Max",
    age: "3 years",
    breed: "Siberian Husky",
    location: "Seattle, WA",
    description: "A gentle giant with beautiful blue eyes and loving personality",
    imageUrl: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 890,
  },
  {
    id: 3,
    name: "Bella",
    age: "1 year",
    breed: "French Bulldog",
    location: "New York, NY",
    description: "Small but mighty, loves cuddles and playing fetch",
    imageUrl: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 1560,
  },
  {
    id: 4,
    name: "Charlie",
    age: "4 years",
    breed: "Labrador Retriever",
    location: "Austin, TX",
    description: "Loyal and friendly, loves swimming and fetching balls",
    imageUrl: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 980,
  },
  {
    id: 5,
    name: "Daisy",
    age: "2 years",
    breed: "Beagle",
    location: "Chicago, IL",
    description: "Curious and playful, always ready for an adventure",
    imageUrl: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    likes: 1120,
  },
];

function SPetlist() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [visibleItems, setVisibleItems] = useState(1);

  // Calculate the number of visible items based on screen size
  const getVisibleItems = () => {
    if (window.innerWidth >= 1024) return 3; // lg breakpoint
    if (window.innerWidth >= 640) return 2;  // sm breakpoint
    return 1;                                // default (mobile)
  };

  // Update visible items on mount and resize
  useEffect(() => {
    const updateVisibleItems = () => setVisibleItems(getVisibleItems());
    updateVisibleItems();
    window.addEventListener('resize', updateVisibleItems);
    return () => window.removeEventListener('resize', updateVisibleItems);
  }, []);

  // Calculate the total number of slides (not pages)
  const totalSlides = pets.length;

  // Calculate the maximum index to prevent blank space
  const maxIndex = Math.max(0, totalSlides - visibleItems);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => {
      const next = prev + 1;
      return next > maxIndex ? 0 : next;
    });
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => {
      const prevIndex = prev - 1;
      return prevIndex < 0 ? maxIndex : prevIndex;
    });
  };

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => setIsAnimating(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  // Calculate the percentage to translate per slide
  const translatePercentage = (100 / visibleItems) * currentIndex;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-7xl">
        <div className="relative">
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${translatePercentage}%)` }}
            >
              {pets.map((pet) => (
                <div
                  key={pet.id}
                  className="w-full sm:w-1/2 lg:w-1/3 p-2 flex-shrink-0 box-border"
                >
                  <div className="relative group rounded-3xl overflow-hidden shadow-xl border border-gray-100 aspect-[3/4] h-[400px] sm:h-[450px] md:h-[500px]">
                    <img
                      src={pet.imageUrl}
                      alt={pet.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{pet.name}</h2>
                      <p className="text-blue-200 font-medium text-sm sm:text-base">{pet.breed}</p>
                      <p className="text-gray-200 text-sm sm:text-base mt-1">{pet.description}</p>
                      <div className="flex items-center space-x-4 mt-4">
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                          <span className="text-gray-200 text-sm sm:text-base">{pet.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
                          <span className="text-gray-200 text-sm sm:text-base">{pet.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 p-3 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 backdrop-blur-sm"
            aria-label="Previous pet"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 p-3 rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all duration-300 backdrop-blur-sm"
            aria-label="Next pet"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-3 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? 'bg-blue-600 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default SPetlist;