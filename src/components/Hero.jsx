import React, { useState } from 'react';
import { Sparkles, ArrowDown, Play, Leaf } from 'lucide-react';

export const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-teal-400 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 animate-float">
          <div className="w-3 h-3 bg-green-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute top-1/3 right-20 animate-float delay-1000">
          <div className="w-2 h-2 bg-emerald-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-1/4 left-1/4 animate-float delay-2000">
          <div className="w-4 h-4 bg-teal-400 rounded-full opacity-60"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
          
          {/* Left side: Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-700 font-medium text-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              #1 Plant Store in the City
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Bring Nature
                <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Into Your Home
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
                Transform your space with our carefully curated collection of premium plants and sustainable gardening solutions.
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Discover eco-friendly plants and expert care guidance that bring the beauty of nature closer to your everyday life. From beginners to experts, we have everything you need.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={scrollToServices}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-2xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl font-bold text-lg flex items-center justify-center group"
              >
                Explore Collection
                <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </button>
              
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-white/80 backdrop-blur-sm text-gray-700 px-8 py-4 rounded-2xl hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-bold text-lg flex items-center justify-center group border-2 border-transparent hover:border-green-200"
              >
                <div className="bg-green-100 p-2 rounded-full mr-3 group-hover:bg-green-200 transition-colors">
                  <Play className="w-4 h-4 text-green-600" />
                </div>
                Watch Story
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-green-600">1000+</div>
                <div className="text-gray-600 text-sm">Happy Customers</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-green-600">500+</div>
                <div className="text-gray-600 text-sm">Plant Varieties</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-green-600">5★</div>
                <div className="text-gray-600 text-sm">Customer Rating</div>
              </div>
            </div>
          </div>

          {/* Right side: Image */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Main Image Container */}
            <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
              <div className="relative">
                {/* Decorative Elements */}
                <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-green-200 to-emerald-200 rounded-3xl transform rotate-3 opacity-60"></div>
                <div className="absolute -top-2 -left-2 w-full h-full bg-gradient-to-br from-green-300 to-emerald-300 rounded-3xl transform rotate-1 opacity-40"></div>
                
                {/* Image */}
                <div className="relative bg-white p-4 rounded-3xl shadow-2xl">
                  <img
                    src="/img6.png"
                    alt="Beautiful Plant Collection"
                    className="w-full max-w-lg h-auto object-contain rounded-2xl"
                  />
                  
                  {/* Floating Badge */}
                  <div className="absolute -top-6 -right-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-full shadow-xl animate-bounce">
                    <div className="text-xs font-bold">Premium Quality</div>
                  </div>
                </div>
              </div>

              {/* Additional Decorative Elements */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="text-sm font-medium text-gray-700">Expert Care Included</div>
                </div>
              </div>

              <div className="absolute -top-8 -right-8 bg-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center space-x-3">
                  <Leaf className="w-5 h-5 text-green-500" />
                  <div className="text-sm font-medium text-gray-700">100% Organic</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center text-gray-400">
            <div className="text-sm mb-2">Scroll to explore</div>
            <ArrowDown className="w-5 h-5" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .delay-1000 { animation-delay: 1s; }
        .delay-2000 { animation-delay: 2s; }
      `}</style>
    </section>
  );
};
