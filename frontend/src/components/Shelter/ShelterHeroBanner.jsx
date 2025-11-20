import React from 'react';
import { Heart, PawPrint, Search, Clock, MapPin, Phone, Mail } from 'lucide-react';

export function ShelterHeroBanner() {
  const [offset, setOffset] = React.useState(0);
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  // Handle scroll for parallax
  React.useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

    const logout = () => {
    // Clear session storage or perform logout logic
    sessionStorage.removeItem('token');
    // Redirect to login page or home page
    window.location.href = '/login'; // Adjust the path as needed
  }
  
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
    <div className="relative h-screen overflow-hidden bg-gradient-to-br from-gray-800 via-gray-900 to-black">
      {/* Inline Styles with Animations */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 10px rgba(255, 191, 0, 0.3); }
          50% { box-shadow: 0 0 20px rgba(255, 191, 0, 0.5); }
        }

        @keyframes subtle-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .animate-bounce {
          animation: bounce 2s infinite;
        }

        .animate-pulse {
          animation: pulse 2s infinite;
        }

        .animate-glow {
          animation: glow 3s infinite;
        }

        .animate-subtle-bounce {
          animation: subtle-bounce 1s ease-in-out;
        }

        .perspective {
          perspective: 1000px;
        }

        .tilt {
          transition: transform 0.5s ease;
        }

        .smooth-transition {
          transition: all 0.8s ease;
        }
      `}</style>

      {/* 3D Parallax Background Layers */}
      <div className="absolute inset-0">
        {/* Background Layer 1 - Farthest */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80')",
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            transform: `translateZ(-200px) scale(1.5) translateY(${offset * 0.3}px)`,
            opacity: 0.8,
          }}
        />
        {/* Background Layer 2 - Middle (Paw Prints) */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://www.transparenttextures.com/patterns/paws.png')",
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            transform: `translateZ(-100px) scale(1.3) translateY(${offset * 0.2}px)`,
            opacity: 0.2,
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60" />
      </div>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-8">
              <div className="flex items-center gap-3">
                <PawPrint className="h-10 w-10 text-amber-500 animate-pulse" />
                <span className="text-2xl font-bold text-white">Paws & Love</span>
              </div>
              <div className="hidden md:flex items-center space-x-6 text-gray-200">
                {[
                  { icon: Clock, text: 'Open 9:00 - 18:00' },
                  { icon: Phone, text: '+1 (555) 123-4567' },
                  { icon: Mail, text: 'contact@pawsandlove.com' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center group cursor-pointer">
                    <item.icon className="h-5 w-5 mr-2 text-amber-500 group-hover:text-amber-400 smooth-transition" />
                    <span className="text-sm group-hover:text-white smooth-transition">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <button 
            onClick={logout}
            className="relative px-6 py-3 bg-amber-500 text-gray-900 rounded-full font-semibold overflow-hidden group">
              <span className="relative z-10 flex items-center">
                Logout
              </span>
              <div className="absolute inset-0 bg-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content with 3D Tilt */}
      <div className="relative z-20 h-full flex items-center justify-center px-4 sm:px-6 lg:px-8 perspective">
        <div
          className="text-center max-w-4xl mx-auto tilt"
          style={{
            transform: `rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)`,
          }}
        >
          <div className="relative mb-12">
            <PawPrint className="h-28 w-28 text-amber-500 mx-auto animate-pulse" />
            <div className="absolute inset-0 bg-amber-500/20 rounded-full animate-glow"></div>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold text-white tracking-tight mb-6">
            <span className="relative inline-block">
              Find Your Friend
              <span className="absolute -bottom-3 left-0 w-full h-1 bg-amber-500 rounded-full"></span>
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-200 mb-12 leading-relaxed max-w-2xl mx-auto">
            Bring joy into your life with a furry companion. Adopt today and start a journey of love and happiness.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="relative px-10 py-4 bg-amber-500 text-gray-900 rounded-full font-semibold overflow-hidden group shadow-lg hover:shadow-amber-500/30 transition-shadow">
              <span className="relative z-10 flex items-center">
                <Heart className="h-6 w-6 mr-2 group-hover:animate-pulse smooth-transition" />
                Adopt Now
              </span>
              <div className="absolute inset-0 bg-amber-400 scale-0 group-hover:scale-100 transition-transform duration-500 origin-center rounded-full"></div>
            </button>
            <button className="relative px-10 py-4 bg-transparent border-2 border-amber-500 text-white rounded-full font-semibold overflow-hidden group shadow-lg hover:shadow-amber-500/30 transition-shadow">
              <span className="relative z-10 flex items-center">
                <PawPrint className="h-6 w-6 mr-2 group-hover:animate-subtle-bounce smooth-transition" />
                Meet Our Pets
              </span>
              <div className="absolute inset-0 bg-amber-500/20 scale-0 group-hover:scale-100 transition-transform duration-500 origin-center rounded-full"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
        <div className="relative">
          <div className="w-12 h-16 border-2 border-amber-500/60 rounded-full flex items-start justify-center pt-3 animate-bounce">
            <div className="w-2 h-4 bg-amber-500 rounded-full animate-pulse"></div>
          </div>
          <div className="absolute inset-0 bg-amber-500/20 rounded-full animate-glow"></div>
        </div>
      </div>
    </div>
  );
}

export default ShelterHeroBanner;