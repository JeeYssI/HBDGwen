import React from 'react';
import { Gift, Star, Heart } from 'lucide-react';

function App() {
  // Roblox-themed images (using gaming/colorful stock photos)
  const images = [
    "/Pic1.jpg",
    "/Pic2.jpeg",
    "/Pic3.jpeg",
    "/Pic4.jpg",
    "/Pic5.jpg"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 overflow-hidden">
      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-8 h-8 bg-yellow-400 rounded-lg rotate-45 animate-bounce"></div>
        <div className="absolute top-20 right-20 w-6 h-6 bg-green-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-10 h-10 bg-red-400 rounded-lg rotate-12 animate-bounce delay-300"></div>
        <div className="absolute top-1/3 right-10 w-4 h-4 bg-orange-400 rounded-full animate-ping"></div>
        <div className="absolute bottom-1/3 left-1/4 w-6 h-6 bg-cyan-400 rounded-lg rotate-45 animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="text-center py-8 px-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 mx-4 shadow-2xl border-4 border-white/30">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 drop-shadow-lg">
              🎉 HAPPY BIRTHDAY 🎉
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-yellow-300 drop-shadow-lg animate-pulse">
              GWEN!
            </h2>
            <div className="flex justify-center items-center mt-4 space-x-2">
              <Star className="w-6 h-6 text-yellow-300 animate-spin" />
              <Gift className="w-8 h-8 text-pink-300 animate-bounce" />
              <Heart className="w-6 h-6 text-red-400 animate-pulse" />
            </div>
          </div>
        </header>

        {/* Auto-scrolling Images Container */}
        <div className="flex-1 flex items-center justify-center py-8">
          <div className="w-full max-w-6xl mx-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-2xl border-2 border-white/20">
              <div className="overflow-hidden rounded-xl">
                <div className="flex animate-scroll-left">
                  {/* First set of images */}
                  {images.map((img, index) => (
                    <div 
                      key={`first-${index}`} 
                      className="flex-shrink-0 w-64 h-48 mx-2 rounded-xl overflow-hidden shadow-lg border-4 border-white/50 transform hover:scale-105 transition-transform duration-300"
                    >
                      <img 
                        src={img} 
                        alt={`Celebration ${index + 1}`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  {/* Duplicate set for seamless loop */}
                  {images.map((img, index) => (
                    <div 
                      key={`second-${index}`} 
                      className="flex-shrink-0 w-64 h-48 mx-2 rounded-xl overflow-hidden shadow-lg border-4 border-white/50 transform hover:scale-105 transition-transform duration-300"
                    >
                      <img 
                        src={img} 
                        alt={`Celebration ${index + 1} duplicate`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Birthday Message Container */}
        <footer className="pb-8 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-pink-400 via-red-400 to-orange-400 rounded-3xl p-8 shadow-2xl border-4 border-white/30 transform hover:scale-105 transition-transform duration-300">
              <div className="text-center text-white">
                <div className="mb-6">
                  <div className="flex justify-center space-x-4 mb-4">
                    <div className="w-4 h-4 bg-yellow-300 rounded-full animate-bounce"></div>
                    <div className="w-4 h-4 bg-green-300 rounded-full animate-bounce delay-100"></div>
                    <div className="w-4 h-4 bg-blue-300 rounded-full animate-bounce delay-200"></div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 drop-shadow-lg">
                    🎂 Special Birthday Wishes! 🎂
                  </h3>
                </div>
                
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/30">
                  <p className="text-lg md:text-xl leading-relaxed font-medium mb-4">
                    "Happy happy birthday sa isa sa pinaka dabest na friend ko, Gwen! Sana ay mag-enjoy ka 
                    nang sobra sa special day mo. Good luck sa lahat ng ginagawa mo diyan sa Manila, palagi akong
                    proud sa 'yo. Tandaan mo na lagi kang mag-iingat at maging masaya kahit anong mangyari. At
                    siyempre, 'wag na 'wag mong kakalimutan mag Roblox, hahaha! Happy birthday ulit!
                  </p>
                  <p className="text-lg md:text-xl font-bold text-yellow-200">
                    HAPPY BIRTHDAY NURSE GWEN 🎉
                  </p>
                  <div className="mt-6 flex justify-center">
                    <div className="bg-yellow-400 text-gray-800 px-6 py-2 rounded-full font-black text-lg shadow-lg animate-pulse">
                      From: JC and RHY
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;