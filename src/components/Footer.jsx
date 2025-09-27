import React from 'react';
import { 
  Leaf, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Heart,
  ArrowUp,
  Clock,
  Shield,
  Truck,
  Award
} from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-green-400 rounded-full blur-3xl"></div>
        <div className="absolute top-32 right-20 w-48 h-48 bg-emerald-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-32 w-40 h-40 bg-teal-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Top Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center mb-6">
                <div className="bg-green-600 p-3 rounded-xl mr-3">
                  <Leaf className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Plant Vitrine</h3>
                  <p className="text-green-300 text-sm">Growing Dreams</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Transform your space with our carefully curated collection of premium plants. 
                From exotic houseplants to garden essentials, we're your trusted partner in 
                creating green sanctuaries.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="bg-green-700 hover:bg-green-600 p-3 rounded-xl transition-colors duration-300 group">
                  <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a href="#" className="bg-green-700 hover:bg-green-600 p-3 rounded-xl transition-colors duration-300 group">
                  <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a href="#" className="bg-green-700 hover:bg-green-600 p-3 rounded-xl transition-colors duration-300 group">
                  <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
                <a href="#" className="bg-green-700 hover:bg-green-600 p-3 rounded-xl transition-colors duration-300 group">
                  <Youtube className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-green-300">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'About', 'Services', 'Gallery', 'Blog', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-300 hover:text-green-300 hover:translate-x-2 transition-all duration-300 flex items-center group">
                      <Leaf className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Plant Categories */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-green-300">Plant Categories</h4>
              <ul className="space-y-3">
                {['Indoor Plants', 'Outdoor Plants', 'Succulents', 'Flowering Plants', 'Herbs & Vegetables', 'Trees & Shrubs'].map((category) => (
                  <li key={category}>
                    <a href="#" className="text-gray-300 hover:text-green-300 hover:translate-x-2 transition-all duration-300 flex items-center group">
                      <Leaf className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {category}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-green-300">Get in Touch</h4>
              <div className="space-y-4">
                <div className="flex items-start group">
                  <div className="bg-green-700 p-2 rounded-lg mr-3 group-hover:bg-green-600 transition-colors">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm">
                      123 Garden Lane<br />
                      Green Valley, CA 90210
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center group">
                  <div className="bg-green-700 p-2 rounded-lg mr-3 group-hover:bg-green-600 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <p className="text-gray-300 text-sm">+1 (555) 123-PLANT</p>
                </div>
                
                <div className="flex items-center group">
                  <div className="bg-green-700 p-2 rounded-lg mr-3 group-hover:bg-green-600 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <p className="text-gray-300 text-sm">hello@plantvitrine.com</p>
                </div>

                <div className="flex items-center group">
                  <div className="bg-green-700 p-2 rounded-lg mr-3 group-hover:bg-green-600 transition-colors">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm font-medium">Business Hours</p>
                    <p className="text-gray-400 text-xs">Mon-Fri: 9AM-7PM</p>
                    <p className="text-gray-400 text-xs">Sat-Sun: 10AM-6PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex items-center group">
                <div className="bg-green-700 p-3 rounded-xl mr-4 group-hover:bg-green-600 transition-colors">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-green-300">Free Delivery</h5>
                  <p className="text-gray-400 text-sm">On orders over $50</p>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="bg-green-700 p-3 rounded-xl mr-4 group-hover:bg-green-600 transition-colors">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-green-300">Plant Guarantee</h5>
                  <p className="text-gray-400 text-sm">30-day healthy promise</p>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="bg-green-700 p-3 rounded-xl mr-4 group-hover:bg-green-600 transition-colors">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-green-300">Expert Care</h5>
                  <p className="text-gray-400 text-sm">Professional guidance</p>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="bg-green-700 p-3 rounded-xl mr-4 group-hover:bg-green-600 transition-colors">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-green-300">Grown with Love</h5>
                  <p className="text-gray-400 text-sm">Sustainably sourced</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0">
                <h4 className="text-2xl font-bold text-green-300 mb-2">Stay Connected</h4>
                <p className="text-gray-300">Get plant care tips, exclusive offers, and new arrivals delivered to your inbox.</p>
              </div>
              <div className="flex w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 md:w-80 px-4 py-3 rounded-l-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
                />
                <button className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-r-xl transition-colors duration-300 flex items-center">
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <p className="text-gray-400 text-sm">
                  © 2024 Plant Vitrine. All rights reserved.
                </p>
                <div className="hidden md:flex space-x-6">
                  <a href="#" className="text-gray-400 hover:text-green-300 text-sm transition-colors">Privacy Policy</a>
                  <a href="#" className="text-gray-400 hover:text-green-300 text-sm transition-colors">Terms of Service</a>
                  <a href="#" className="text-gray-400 hover:text-green-300 text-sm transition-colors">Shipping Policy</a>
                </div>
              </div>
              
              <button
                onClick={scrollToTop}
                className="bg-green-600 hover:bg-green-700 p-3 rounded-xl transition-all duration-300 hover:scale-110 group"
              >
                <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}