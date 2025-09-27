import React, { useState, useEffect } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Heart, 
  Share2, 
  Download,
  Filter,
  Grid3X3,
  Maximize2,
  Search,
  Leaf,
  Camera
} from 'lucide-react';

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [favorites, setFavorites] = useState(new Set());

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const images = [
    { src: "/gallery1.jpg", alt: "Monstera Deliciosa", category: "indoor", type: "Tropical Foliage" },
    { src: "/gallery2.jpg", alt: "Snake Plant Collection", category: "indoor", type: "Low Maintenance" },
    { src: "/gallery3.jpg", alt: "Fiddle Leaf Fig", category: "indoor", type: "Statement Plants" },
    { src: "/gallery4.jpg", alt: "Pothos Varieties", category: "indoor", type: "Hanging Plants" },
    { src: "/gallery5.jpg", alt: "Peace Lily", category: "indoor", type: "Air Purifying" },
    { src: "/gallery6.jpg", alt: "Rubber Tree", category: "indoor", type: "Statement Plants" },
    { src: "/gallery7.jpg", alt: "Succulent Garden", category: "succulent", type: "Desert Plants" },
    { src: "/gallery8.jpg", alt: "Echeveria Collection", category: "succulent", type: "Rosette Succulents" },
    { src: "/gallery9.jpg", alt: "Jade Plant", category: "succulent", type: "Tree Succulents" },
    { src: "/gallery10.jpg", alt: "Aloe Vera", category: "succulent", type: "Medicinal Plants" },
    { src: "/gallery11.jpg", alt: "Cactus Collection", category: "succulent", type: "Desert Cacti" },
    { src: "/gallery12.jpg", alt: "String of Pearls", category: "succulent", type: "Trailing Succulents" },
    { src: "/gallery13.jpg", alt: "Rose Garden", category: "outdoor", type: "Flowering Shrubs" },
    { src: "/gallery14.jpg", alt: "Lavender Field", category: "outdoor", type: "Aromatic Herbs" },
    { src: "/gallery15.jpg", alt: "Herb Garden", category: "outdoor", type: "Culinary Herbs" },
    { src: "/gallery16.jpg", alt: "Japanese Maple", category: "outdoor", type: "Ornamental Trees" },
    { src: "/gallery17.jpg", alt: "Perennial Border", category: "outdoor", type: "Garden Design" },
    { src: "/gallery18.jpg", alt: "Vegetable Patch", category: "outdoor", type: "Edible Gardens" },
    { src: "/gallery19.jpg", alt: "Orchid Collection", category: "flowering", type: "Exotic Flowers" },
    { src: "/gallery20.jpg", alt: "Anthurium Display", category: "flowering", type: "Tropical Blooms" },
    { src: "/gallery21.jpg", alt: "African Violet", category: "flowering", type: "Indoor Blooms" },
    { src: "/gallery22.jpg", alt: "Begonia Varieties", category: "flowering", type: "Colorful Flowers" },
    { src: "/gallery23.jpg", alt: "Hibiscus Flowers", category: "flowering", type: "Tropical Flowers" },
    { src: "/gallery24.jpg", alt: "Bromeliad Garden", category: "flowering", type: "Exotic Plants" },
    { src: "/gallery25.jpg", alt: "Fern Collection", category: "foliage", type: "Shade Plants" },
    { src: "/gallery26.jpg", alt: "Calathea Varieties", category: "foliage", type: "Prayer Plants" },
    { src: "/gallery27.jpg", alt: "Philodendron Display", category: "foliage", type: "Climbing Plants" },
    { src: "/gallery28.jpg", alt: "Dracaena Collection", category: "foliage", type: "Architectural Plants" },
    { src: "/gallery29.jpg", alt: "Hosta Garden", category: "foliage", type: "Shade Perennials" },
    { src: "/gallery30.jpg", alt: "Caladium Display", category: "foliage", type: "Colorful Leaves" },
    { src: "/gallery31.jpg", alt: "Terrarium Collection", category: "arrangements", type: "Glass Gardens" },
    { src: "/gallery32.jpg", alt: "Bonsai Display", category: "arrangements", type: "Miniature Trees" },
    { src: "/gallery33.jpg", alt: "Living Wall", category: "arrangements", type: "Vertical Gardens" },
    { src: "/gallery34.jpg", alt: "Container Garden", category: "arrangements", type: "Pot Arrangements" },
    { src: "/gallery35.jpg", alt: "Wedding Centerpiece", category: "arrangements", type: "Event Florals" },
    { src: "/gallery36.jpg", alt: "Corporate Event", category: "arrangements", type: "Corporate Florals" }
  ];

  const categories = [
    { id: 'all', label: 'All Plants', count: images.length },
    { id: 'indoor', label: 'Indoor Plants', count: images.filter(img => img.category === 'indoor').length },
    { id: 'succulent', label: 'Succulents', count: images.filter(img => img.category === 'succulent').length },
    { id: 'outdoor', label: 'Outdoor Plants', count: images.filter(img => img.category === 'outdoor').length },
    { id: 'flowering', label: 'Flowering Plants', count: images.filter(img => img.category === 'flowering').length },
    { id: 'foliage', label: 'Foliage Plants', count: images.filter(img => img.category === 'foliage').length },
    { id: 'arrangements', label: 'Arrangements', count: images.filter(img => img.category === 'arrangements').length }
  ];

  const filteredImages = images.filter(img => {
    const matchesCategory = filter === 'all' || img.category === filter;
    const matchesSearch = searchTerm === '' || 
      img.alt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      img.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const openModal = (img, index) => {
    setSelectedImage(img);
    setCurrentImageIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    const newIndex = direction === 'next' 
      ? (currentImageIndex + 1) % filteredImages.length
      : (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    
    setCurrentImageIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  const toggleFavorite = (index) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(index)) {
      newFavorites.delete(index);
    } else {
      newFavorites.add(index);
    }
    setFavorites(newFavorites);
  };

  const handleKeyDown = (e) => {
    if (!selectedImage) return;
    
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') navigateImage('prev');
    if (e.key === 'ArrowRight') navigateImage('next');
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, currentImageIndex]);

  if (isLoading) {
    return (
      <section className="min-h-screen bg-gradient-to-br from-white via-green-50/30 to-emerald-50/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-32 h-8 bg-gray-200 rounded mx-auto mb-4 animate-pulse"></div>
            <div className="w-64 h-4 bg-gray-200 rounded mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
                <div className="w-full h-48 bg-gray-200"></div>
                <div className="p-4">
                  <div className="w-3/4 h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="w-1/2 h-3 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="gallery" className="relative min-h-screen bg-gradient-to-br from-white via-green-50/30 to-emerald-50/30 py-20 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-32 left-10 w-64 h-64 bg-green-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-10 w-80 h-80 bg-emerald-400 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-teal-400 rounded-full blur-3xl"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-20 animate-float">
          <Camera className="w-8 h-8 text-green-400 opacity-40" />
        </div>
        <div className="absolute top-1/3 right-32 animate-float delay-1000">
          <Leaf className="w-6 h-6 text-emerald-400 opacity-40" />
        </div>
        <div className="absolute bottom-1/4 left-1/4 animate-float delay-2000">
          <Heart className="w-7 h-7 text-teal-400 opacity-40" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-700 font-medium text-sm mb-6">
            <Camera className="w-4 h-4 mr-2" />
            Plant Gallery Showcase
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Nature's Beauty
            <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              In Every Frame
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our stunning collection of plants, arrangements, and garden designs. Each image tells a story of growth, beauty, and natural wonder.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-12 space-y-4 lg:space-y-0">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search plants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-0 transition-colors duration-200 bg-white/80 backdrop-blur-sm"
            />
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded-xl transition-colors duration-300 ${
                viewMode === 'grid' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-white text-gray-600 hover:bg-green-50'
              }`}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
                filter === category.id
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                  : 'bg-white/80 text-gray-600 hover:bg-green-50 border border-gray-200'
              }`}
            >
              {category.label}
              <span className="ml-2 text-sm opacity-75">({category.count})</span>
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        }`}>
          {filteredImages.map((img, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden cursor-pointer"
              onClick={() => openModal(img, index)}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-bold text-lg">{img.alt}</h3>
                        <p className="text-gray-200 text-sm">{img.type}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(index);
                          }}
                          className={`p-2 rounded-full transition-colors duration-300 ${
                            favorites.has(index)
                              ? 'bg-red-500 text-white'
                              : 'bg-white/20 text-white hover:bg-white/30'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${favorites.has(index) ? 'fill-current' : ''}`} />
                        </button>
                        <button className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors duration-300">
                          <Maximize2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-green-600 text-white text-xs font-bold rounded-full">
                    {img.category.charAt(0).toUpperCase() + img.category.slice(1)}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-green-600 transition-colors duration-300">
                  {img.alt}
                </h3>
                <p className="text-gray-600 text-sm">{img.type}</p>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-gray-500">Available</span>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-gray-400 hover:text-green-600 transition-colors duration-300">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No plants found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-7xl max-h-full w-full">
            {/* Navigation */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('prev');
              }}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors duration-300 z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('next');
              }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors duration-300 z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors duration-300 z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image */}
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white p-6 rounded-b-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{selectedImage.alt}</h3>
                  <p className="text-gray-200">{selectedImage.type}</p>
                  <div className="flex items-center mt-2">
                    <span className="px-2 py-1 bg-green-600 text-white text-xs rounded-full">
                      {selectedImage.category.charAt(0).toUpperCase() + selectedImage.category.slice(1)}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors duration-300">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors duration-300">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors duration-300">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="text-center mt-4 text-gray-300 text-sm">
                {currentImageIndex + 1} of {filteredImages.length}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float { 
          animation: float 4s ease-in-out infinite; 
        }
        .delay-1000 { animation-delay: 1s; }
        .delay-2000 { animation-delay: 2s; }
      `}</style>
    </section>
  );
}