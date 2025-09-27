import React, { useState, useEffect } from 'react';
import { 
  Truck, 
  Home, 
  Globe, 
  Flower2, 
  Calendar, 
  Wrench,
  ArrowRight,
  CheckCircle,
  Star,
  Clock,
  Shield,
  Leaf
} from "lucide-react";

export const Services = () => {
  const [activeService, setActiveService] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById('services');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Truck,
      title: "Plant Delivery & Setup",
      description: "Premium plants delivered with professional setup and positioning guidance.",
      features: ["Same-day delivery available", "Professional plant placement", "Care instruction included", "30-day health guarantee"],
      price: "Starting at $25",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Home,
      title: "Interior Plant Design",
      description: "Transform your space with custom plant arrangements designed for your lifestyle.",
      features: ["Space assessment", "Custom design plan", "Plant selection & sourcing", "Installation & styling"],
      price: "Starting at $150",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: Globe,
      title: "Sustainability Workshops",
      description: "Learn eco-friendly gardening techniques and sustainable plant care practices.",
      features: ["Group & private sessions", "Hands-on learning", "Take-home materials", "Expert certification"],
      price: "Starting at $45",
      color: "from-teal-500 to-green-500"
    },
    {
      icon: Flower2,
      title: "Plant Health Consultations",
      description: "Personalized plant care plans and troubleshooting from certified horticulturists.",
      features: ["Plant health assessment", "Custom care schedules", "Problem diagnosis", "Ongoing support"],
      price: "Starting at $75",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Calendar,
      title: "Event Plant Styling",
      description: "Create memorable experiences with living plant decorations for your special events.",
      features: ["Wedding & party decor", "Corporate events", "Seasonal arrangements", "Rental & purchase options"],
      price: "Starting at $200",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: Wrench,
      title: "Plant Maintenance Service",
      description: "Professional ongoing care to keep your plant investments healthy and beautiful.",
      features: ["Weekly/monthly visits", "Pruning & repotting", "Pest & disease treatment", "Seasonal adjustments"],
      price: "Starting at $80/month",
      color: "from-teal-500 to-green-500"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      service: "Interior Plant Design",
      rating: 5,
      comment: "They transformed our office into a green oasis. Productivity and morale have never been better!"
    },
    {
      name: "Michael Chen",
      service: "Plant Maintenance",
      rating: 5,
      comment: "Professional, reliable, and our plants have never looked healthier. Worth every penny!"
    },
    {
      name: "Emma Rodriguez",
      service: "Sustainability Workshop",
      rating: 5,
      comment: "Learned so much about eco-friendly gardening. The hands-on approach was fantastic!"
    }
  ];

  return (
    <section id="services" className="relative min-h-screen bg-gradient-to-br from-gray-50 via-green-50/50 to-emerald-50/50 py-20 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-emerald-400 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-teal-400 rounded-full blur-3xl"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-16 animate-float">
          <Leaf className="w-8 h-8 text-green-400 opacity-40" />
        </div>
        <div className="absolute top-1/3 right-20 animate-float delay-1000">
          <Flower2 className="w-6 h-6 text-emerald-400 opacity-40" />
        </div>
        <div className="absolute bottom-1/4 left-1/3 animate-float delay-2000">
          <Globe className="w-7 h-7 text-teal-400 opacity-40" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 bg-green-100 rounded-full text-green-700 font-medium text-sm mb-6">
            <Star className="w-4 h-4 mr-2" />
            Premium Plant Services
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Comprehensive Plant
            <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Care Solutions
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From delivery to long-term care, we provide expert services to ensure your plants thrive in every environment and occasion.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setActiveService(index)}
            >
              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Icon */}
              <div className={`relative z-10 bg-gradient-to-br ${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <div className="text-green-600 font-bold text-lg">
                    {service.price}
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-6 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 font-bold flex items-center justify-center group/btn">
                  Book Service
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Why Choose Our Services */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our
                <span className="block bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Professional Services?
                </span>
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                With over 15 years of horticultural expertise, we provide comprehensive plant care solutions that go beyond simple delivery.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="bg-green-100 p-2 rounded-lg mr-4">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Certified Experts</h4>
                    <p className="text-gray-600 text-sm">Licensed horticulturists and plant specialists</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="bg-green-100 p-2 rounded-lg mr-4">
                    <Clock className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Flexible Scheduling</h4>
                    <p className="text-gray-600 text-sm">Services available 7 days a week</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="bg-green-100 p-2 rounded-lg mr-4">
                    <Star className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Satisfaction Guaranteed</h4>
                    <p className="text-gray-600 text-sm">100% satisfaction or money back</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-gray-900 mb-6">What Our Clients Say</h4>
              
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-50 rounded-2xl p-6">
                  <div className="flex items-center mb-3">
                    <div className="flex text-yellow-400 mr-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">{testimonial.service}</span>
                  </div>
                  <p className="text-gray-700 mb-3 italic">"{testimonial.comment}"</p>
                  <p className="font-bold text-gray-900">— {testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Space?
          </h3>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Book a consultation today and let our experts create the perfect plant solution for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Schedule Consultation
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-105">
              View All Services
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-float { 
          animation: float 4s ease-in-out infinite; 
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        .delay-1000 { animation-delay: 1s; }
        .delay-2000 { animation-delay: 2s; }
      `}</style>
    </section>
  );
}