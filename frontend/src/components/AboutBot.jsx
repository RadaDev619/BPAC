import React from 'react';
import { Heart, PawPrint, Medal, Clock } from 'lucide-react';

function AboutBot() {
  const features = [
    {
      icon: Heart,
      title: "Pet Grooming",
      description: "Professional grooming services for all breeds and sizes"
    },
    {
      icon: PawPrint,
      title: "Quality Products",
      description: "Premium pet food, toys, and accessories for your furry friends"
    },
    {
      icon: Medal,
      title: "Expert Staff",
      description: "Certified pet care specialists with years of experience"
    },
    {
      icon: Clock,
      title: "Extended Hours",
      description: "Open early and late to serve you and your pets better"
    }
  ];

  return (
    <section className="w-full bg-gradient-to-b from-yellow-50 to-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`bg-white/30 backdrop-blur-lg p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-lg border border-white/50 animate-slide-in-${
                  index % 2 === 0 ? 'left' : 'right'
                } hover:scale-105 hover:shadow-2xl transition-all duration-300`}
              >
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-yellow-100/50 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <feature.icon
                      className={`h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 ${
                        index % 2 === 0 ? 'text-yellow-600 animate-pulse' : 'text-orange-600 animate-bounce'
                      }`}
                    />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">{feature.title}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Image Section */}
          <div className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden shadow-xl animate-slide-in-right">
            <img
              src="https://images.unsplash.com/photo-1587560699334-cc4ff634909a?q=80&w=2070&auto=format&fit=crop"
              alt="Pet shop interior with happy pets"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 group-hover:bg-opacity-80">
              <div className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-4 sm:left-6 lg:left-8 right-4 sm:right-6 lg:right-8">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 sm:mb-3">Your Pet's Paradise</h2>
                <p className="text-sm sm:text-base lg:text-lg text-gray-200">Everything your pet needs under one roof</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for Animations */}
      <style jsx>{`
        @keyframes slideInLeft {
          0% {
            opacity: 0;
            transform: translateX(-50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          0% {
            opacity: 0;
            transform: translateX(50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
          animation-delay: 0.3s;
        }
      `}</style>
    </section>
  );
}

export default AboutBot;