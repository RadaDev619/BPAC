import React from 'react';
import { Dog, Heart, Bone, PawPrint } from 'lucide-react';

function Aboutus() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 sm:py-12 md:py-16 relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-100 rounded-full opacity-20 blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-100 rounded-full opacity-20 blur-3xl animate-float-delayed"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* First card - Our Pets */}
          <div className="lg:col-span-4 bg-white/30 backdrop-blur-md rounded-2xl p-6 shadow-lg transition-all duration-500 transform hover:-translate-y-2 group overflow-hidden relative border border-white/20 hover:bg-white/50 hover:backdrop-blur-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex flex-col h-full animate-slide-in-up relative">
              <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                <div className="p-2 sm:p-3 bg-blue-100/50 backdrop-blur-sm rounded-xl group-hover:bg-blue-200/70 group-hover:scale-110 transition-all duration-300">
                  <Dog className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 group-hover:text-blue-700 animate-bounce" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-300">Our Pets</h3>
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed group-hover:text-blue-900 transition-colors duration-300">
                Discover your perfect companion among our lovingly cared-for pets. Each one has been carefully selected and nurtured.
              </p>
              <div className="mt-auto transform transition-transform duration-500 group-hover:scale-[1.02]">
                <img
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80"
                  alt="Happy dogs"
                  className="rounded-xl object-cover w-full h-32 sm:h-40 hover:shadow-lg transition-shadow duration-300 group-hover:shadow-blue-300/50"
                />
              </div>
            </div>
          </div>

          {/* Second card - Pet Care */}
          <div className="lg:col-span-4 bg-white/30 backdrop-blur-md rounded-2xl p-6 shadow-lg transition-all duration-500 transform hover:-translate-y-2 group overflow-hidden relative border border-white/20 hover:bg-white/50 hover:backdrop-blur-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex flex-col h-full animate-slide-in-up delay-100 relative">
              <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                <div className="p-2 sm:p-3 bg-purple-100/50 backdrop-blur-sm rounded-xl group-hover:bg-purple-200/70 group-hover:scale-110 transition-all duration-300">
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 group-hover:text-purple-700 animate-pulse" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors duration-300">Pet Care</h3>
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed group-hover:text-purple-900 transition-colors duration-300">
                Expert grooming, health services, and personalized care packages to keep your furry friend looking and feeling their absolute best.
              </p>
              <div className="mt-auto transform transition-transform duration-500 group-hover:scale-[1.02]">
                <img
                  src="https://images.unsplash.com/photo-1527526029430-319f10814151?auto=format&fit=crop&w=800&q=80"
                  alt="Pet grooming"
                  className="rounded-xl object-cover w-full h-32 sm:h-40 hover:shadow-lg transition-shadow duration-300 group-hover:shadow-purple-300/50"
                />
              </div>
            </div>
          </div>

          {/* Third card - Pet Products */}
          <div className="lg:col-span-4 lg:row-span-2 bg-white/30 backdrop-blur-md rounded-2xl p-6 shadow-lg transition-all duration-500 transform hover:-translate-y-2 group overflow-hidden relative border border-white/20 hover:bg-white/50 hover:backdrop-blur-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-green-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex flex-col h-full animate-slide-in-up delay-200 relative">
              <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                <div className="p-2 sm:p-3 bg-green-100/50 backdrop-blur-sm rounded-xl group-hover:bg-green-200/70 group-hover:scale-110 transition-all duration-300">
                  <Bone className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 group-hover:text-green-700 animate-bounce" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors duration-300">Pet Products</h3>
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6 group-hover:text-green-900 transition-colors duration-300">
                Premium selection of toys, treats, and essentials. We carefully curate our products to ensure quality and safety.
              </p>
              <div className="flex-1 transform transition-transform duration-500 group-hover:scale-[1.02]">
                <img
                  src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80"
                  alt="Pet toys"
                  className="rounded-xl object-cover w-full h-32 sm:h-40 lg:h-full hover:shadow-lg transition-shadow duration-300 group-hover:shadow-green-300/50"
                />
              </div>
            </div>
          </div>

          {/* Fourth card - Our Services */}
          <div className="sm:col-span-2 lg:col-span-8 bg-white/30 backdrop-blur-md rounded-2xl p-6 shadow-lg transition-all duration-500 transform hover:-translate-y-2 group overflow-hidden relative border border-white/20 hover:bg-white/50 hover:backdrop-blur-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-orange-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="flex flex-col sm:flex-row h-full gap-6 sm:gap-8 animate-slide-in-up delay-300 relative">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                  <div className="p-2 sm:p-3 bg-orange-100/50 backdrop-blur-sm rounded-xl group-hover:bg-orange-200/70 group-hover:scale-110 transition-all duration-300">
                    <PawPrint className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600 group-hover:text-orange-700 animate-pulse" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-orange-700 transition-colors duration-300">Our Services</h3>
                </div>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4 group-hover:text-orange-900 transition-colors duration-300">
                  Comprehensive pet care services tailored to your pet's unique needs. From training to spa days, we've got everything covered.
                </p>
                <ul className="text-gray-700 text-sm sm:text-base space-y-2">
                  <li className="flex items-center transform transition-transform hover:translate-x-2 duration-300 group-hover:text-orange-800">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 group-hover:bg-orange-600 transition-colors duration-300"></span>
                    Luxury Pet Grooming & Spa
                  </li>
                  <li className="flex items-center transform transition-transform hover:translate-x-2 duration-300 group-hover:text-orange-800">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 group-hover:bg-orange-600 transition-colors duration-300"></span>
                    Professional Training Programs
                  </li>
                  <li className="flex items-center transform transition-transform hover:translate-x-2 duration-300 group-hover:text-orange-800">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 group-hover:bg-orange-600 transition-colors duration-300"></span>
                    Premium Daycare Facilities
                  </li>
                </ul>
              </div>
              <div className="flex-1 transform transition-transform duration-500 group-hover:scale-[1.02]">
                <img
                  src="https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80"
                  alt="Pet care service"
                  className="rounded-xl object-cover w-full h-48 sm:h-64 lg:h-full hover:shadow-lg transition-shadow duration-300 group-hover:shadow-orange-300/50"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for Animations */}
      <style jsx>{`
        @keyframes slideInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-slide-in-up {
          animation: slideInUp 0.8s ease-out forwards;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 6s ease-in-out infinite;
          animation-delay: 3s;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  );
}

export default Aboutus;