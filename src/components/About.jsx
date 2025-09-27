
import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  Award, 
  Users, 
  TreePine, 
  Clock, 
  Sprout,
  Heart,
  Shield,
  Star,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

export const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    customers: 0,
    varieties: 0,
    experience: 0,
    projects: 0
  });

  const finalCounts = {
    customers: 1000,
    varieties: 500,
    experience: 15,
    projects: 200
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById('about');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        setCounts({
          customers: Math.round(finalCounts.customers * easeOutQuart),
          varieties: Math.round(finalCounts.varieties * easeOutQuart),
          experience: Math.round(finalCounts.experience * easeOutQuart),
          projects: Math.round(finalCounts.projects * easeOutQuart)
        });

        if (step >= steps) clearInterval(timer);
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [isVisible]);

  const features = [
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "30-day health guarantee on all plants"
    },
    {
      icon: Heart,
      title: "Sustainably Sourced",
      description: "Eco-friendly and ethically grown plants"
    },
    {
      icon: Star,
      title: "Expert Care Tips",
      description: "Professional guidance for plant success"
    },
    {
      icon: Sprout,
      title: "Beginner Friendly",
      description: "Perfect plants for every skill level"
    }
  ];

  const stats = [
    {
      icon: Users,
      number: counts.customers,
      suffix: '+',
      label: 'Happy Customers',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: TreePine,
      number: counts.varieties,
      suffix: '+',
      label: 'Plant Varieties',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: Clock,
      number: counts.experience,
      suffix: '+',
      label: 'Years Experience',
      color: 'from-teal-500 to-green-500'
    },
    {
      icon: Award,
      number: counts.projects,
      suffix: '+',
      label: 'Eco Projects',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section id="about" className="relative min-h-screen bg-gradient-to-br from-white via-green-50/30 to-emerald-50/30 py-20 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-32 left-10 w-64 h-64 bg-green-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-10 w-80 h-80 bg-emerald-400 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-teal-400 rounded-full blur-3xl"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-20 animate-float">
          <Leaf className="w-6 h-6 text-green-400 opacity-60" />
        </div>
        <div className="absolute top-1/3 right-32 animate-float delay-1000">
          <Sprout className="w-5 h-5 text-emerald-400 opacity-60" />
        </div>
        <div className="absolute bottom-1/4 left-1/4 animate-float delay-2000">
          <TreePine className="w-7 h-7 text-teal-400 opacity-60" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left side: Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative group">
              {/* Decorative Elements */}
              <div className="absolute -top-6 -left-6 w-full h-full bg-gradient-to-br from-green-200 to-emerald-200 rounded-3xl transform -rotate-3 opacity-60 group-hover:rotate-0 transition-transform duration-500"></div>
              <div className="absolute -top-3 -left-3 w-full h-full bg-gradient-to-br from-green-300 to-emerald-300 rounded-3xl transform -rotate-1 opacity-40 group-hover:rotate-1 transition-transform duration-500"></div>
              
              {/* Main Image Container */}
              <div className="relative bg-white p-6 rounded-3xl shadow-2xl overflow-hidden group-hover:scale-105 transition-transform duration-500">
                <img
                  src="/image3.jpg"
                  alt="About Plant Vitrine - Sustainable Plant Collection"
                  className="w-full h-96 object-cover rounded-2xl"
                />
                
                {/* Overlay Badge */}
                <div className="absolute top-10 right-10 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                  <div className="flex items-center text-green-600 font-bold text-sm">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Certified Organic
                  </div>
                </div>

                {/* Bottom Badge */}
                <div className="absolute bottom-10 left-10 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-2xl shadow-xl">
                  <div className="text-sm font-bold">15+ Years of Excellence</div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-xl p-6 animate-float">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-3 rounded-xl">
                    <Heart className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">4.9★</div>
                    <div className="text-sm text-gray-600">Customer Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side: Content */}
          <div className="space-y-8 order-1 lg:order-2">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-700 font-medium text-sm">
              <Leaf className="w-4 h-4 mr-2" />
              About Our Story
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Growing Dreams,
                <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  One Plant at a Time
                </span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                At Plant Vitrine, we believe in creating sustainable connections between people and nature through carefully curated plant collections.
              </p>
            </div>

            {/* Description */}
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                Our mission is to inspire healthier, greener lifestyles by bringing the beauty and benefits of plants into everyday spaces. From bustling offices to cozy homes, we help transform environments into thriving green sanctuaries.
              </p>
              <p>
                Whether you're a seasoned plant parent, a curious beginner, or someone looking to make a positive environmental impact, we're here to guide your journey with expert knowledge and premium quality plants.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 group">
                  <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:bg-green-200 transition-colors">
                    <feature.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-2xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-bold flex items-center group">
                Learn More About Us
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Impact in Numbers
            </h3>
            <p className="text-xl text-gray-600">
              Trusted by thousands of plant lovers worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className={`bg-gradient-to-r ${stat.color} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                    {stat.number}{stat.suffix}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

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