import React from 'react';
import { Bone, Heart, Star, ArrowRight } from 'lucide-react';

function HeroBanner() {
  const [offset, setOffset] = React.useState(0);
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  // Handle scroll for parallax
  React.useEffect(() => {
    const handleScroll = () => setOffset(window.pageYOffset);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle mouse movement for 3D tilt effect
  React.useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.clientX) / 50;
      const y = (window.innerHeight / 2 - e.clientY) / 50;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-white relative overflow-hidden">
      {/* Inline Styles with Enhanced Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }

        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes scaleIn {
          0% { opacity: 0; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes slideInLeft {
          0% { opacity: 0; transform: translateX(-50px); }
          100% { opacity: 1; transform: translateX(0); }
        }

        @keyframes slideInRight {
          0% { opacity: 0; transform: translateX(50px); }
          100% { opacity: 1; transform: translateX(0); }
        }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 10px rgba(255, 191, 0, 0.3); }
          50% { box-shadow: 0 0 20px rgba(255, 191, 0, 0.5); }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }

        @keyframes rotatePulse {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(10deg) scale(1.05); }
        }

        @keyframes ripple {
          0% { box-shadow: 0 0 0 0 rgba(255, 191, 0, 0.4); }
          70% { box-shadow: 0 0 0 20px rgba(255, 191, 0, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 191, 0, 0); }
        }

        @keyframes sway {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(2deg); }
          75% { transform: rotate(-2deg); }
        }

        .animate-float { animation: float 12s ease-in-out infinite; }
        .animate-fade-in-up { animation: fadeInUp 1s ease-out forwards; }
        .animate-scale-in { animation: scaleIn 0.8s ease-out forwards; }
        .animate-slide-in-left { animation: slideInLeft 0.8s ease-out forwards; }
        .animate-slide-in-right { animation: slideInRight 0.8s ease-out forwards; animation-delay: 0.3s; }
        .animate-pulse-glow { animation: pulseGlow 3s infinite; }
        .animate-bounce { animation: bounce 2s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 1.5s ease-in-out infinite; }
        .animate-rotate-pulse { animation: rotatePulse 2s ease-in-out infinite; }
        .animate-ripple { animation: ripple 2s infinite; }
        .animate-sway { animation: sway 4s ease-in-out infinite; }
        .perspective { perspective: 1000px; }
        .tilt { transition: transform 0.5s ease; }
        .smooth-transition { transition: all 0.8s ease; }
      `}</style>

      {/* 3D Parallax Background Layers */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 animate-float"
          style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(255, 191, 0, 0.2), transparent 70%)',
            transform: `translateZ(-200px) scale(1.5) translateY(${offset * 0.3}px)`,
            opacity: 0.5,
          }}
        />
        <div
          className="absolute inset-0 animate-sway"
          style={{
            backgroundImage: "url('https://www.transparenttextures.com/patterns/paws.png')",
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            transform: `translateZ(-100px) scale(1.3) translateY(${offset * 0.2}px)`,
            opacity: 0.1,
          }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto px-4 pt-12 sm:pt-16 md:pt-20 lg:pt-32 pb-16 sm:pb-20 md:pb-24 lg:pb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Text Section */}
          <div className="space-y-4 sm:space-y-6 md:space-y-8">
            <div className="inline-flex items-center space-x-2 bg-yellow-200 px-3 py-1 sm:px-4 sm:py-2 md:px-5 md:py-3 rounded-full animate-fade-in-up">
              <Bone className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-yellow-700 animate-rotate-pulse" />
              <span className="text-sm sm:text-base md:text-lg text-yellow-900 font-medium animate-fade-in-up">Premium Pet Services</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight animate-fade-in-up">
              Give Your Pet
              <span className="block text-yellow-600 animate-bounce">The Love They Deserve</span>
            </h1>

            <p className="text-gray-700 text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed animate-fade-in-up">
              Discover top-tier pet care tailored to your furry friend's needs. We provide exceptional services with love and dedication.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 md:space-x-8 animate-fade-in-up">
              <button className="group bg-yellow-600 text-white px-5 py-3 sm:px-7 sm:py-4 md:px-9 md:py-5 rounded-full hover:bg-yellow-700 transition-all flex items-center space-x-3 w-full sm:w-auto animate-ripple">
                <span className="text-base sm:text-lg md:text-xl font-medium">Book a Visit</span>
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 group-hover:translate-x-2 smooth-transition animate-bounce" />
              </button>

              <div className="space-y-2 animate-scale-in">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-yellow-500 animate-twinkle"
                        fill="currentColor"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                    ))}
                  </div>
                  <span className="text-yellow-800 font-medium text-sm sm:text-base md:text-lg animate-fade-in-up">5.0</span>
                </div>
                <p className="text-gray-600 text-sm sm:text-base md:text-lg animate-fade-in-up">From 3,500+ happy pet owners</p>
              </div>
            </div>
          </div>

          {/* Improved 3D Image Section with Parallax and Tilt */}
          <div className="relative mt-6 sm:mt-8 md:mt-0 perspective">
            <div
              className="relative z-0 group tilt"
              style={{
                transform: `rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)`,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1605568427561-40dd23c2acea"
                alt="Beautiful Husky"
                className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] object-cover rounded-[2rem] shadow-2xl transition-transform duration-500 group-hover:scale-105 animate-sway"
                style={{
                  transform: `translateZ(50px)`,
                }}
              />

              {/* Floating Stat Cards with Glassmorphism and Animations */}
              <div
                className="absolute -left-4 sm:-left-6 md:-left-10 lg:-left-14 top-1/4 sm:top-1/3 md:top-1/4 bg-white/20 backdrop-blur-lg p-4 sm:p-5 md:p-7 rounded-xl sm:rounded-2xl md:rounded-3xl shadow-lg border border-white/40 animate-slide-in-left hover:scale-110 hover:shadow-2xl smooth-transition tilt"
                style={{
                  transform: `translateZ(100px) rotateX(${mousePos.y * 0.5}deg) rotateY(${mousePos.x * 0.5}deg)`,
                }}
              >
                <div className="flex items-center space-x-2 md:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-yellow-100/60 backdrop-blur-sm rounded-full flex items-center justify-center animate-pulse-glow">
                    <Heart className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-yellow-700 animate-rotate-pulse" />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl md:text-3xl font-bold text-yellow-700 animate-bounce">15k+</p>
                    <p className="text-gray-900 text-sm sm:text-base md:text-lg animate-fade-in-up">Happy Pets</p>
                  </div>
                </div>
              </div>

              <div
                className="absolute -right-4 sm:-right-6 md:-right-10 lg:-right-14 bottom-1/4 sm:bottom-1/3 md:bottom-1/4 bg-white/20 backdrop-blur-lg p-4 sm:p-5 md:p-7 rounded-xl sm:rounded-2xl md:rounded-3xl shadow-lg border border-white/40 animate-slide-in-right hover:scale-110 hover:shadow-2xl smooth-transition tilt"
                style={{
                  transform: `translateZ(100px) rotateX(${mousePos.y * 0.5}deg) rotateY(${mousePos.x * 0.5}deg)`,
                }}
              >
                <div className="flex items-center space-x-2 md:space-x-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-orange-100/60 backdrop-blur-sm rounded-full flex items-center justify-center animate-pulse-glow">
                    <Bone className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-orange-700 animate-rotate-pulse" />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-700 animate-bounce">24/7</p>
                    <p className="text-gray-900 text-sm sm:text-base md:text-lg animate-fade-in-up">Care Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroBanner;