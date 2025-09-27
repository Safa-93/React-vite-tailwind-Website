
import React, { useState, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Leaf, MessageCircle } from 'lucide-react';

export const Contact = () => {
  // EmailJS Configuration - Replace with your actual values
  const EMAILJS_SERVICE_ID = 'service_e7wjy0f';
  const EMAILJS_TEMPLATE_ID = 'template_mjgk8us';
  const EMAILJS_PUBLIC_KEY = 'rUbzr3yhH36qnJmsb';

  const form = useRef();
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    subject: '',
    message: '',
    plant_interest: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Since EmailJS is not available in this environment, we'll simulate form submission
      // In a real application, you would replace this with actual EmailJS implementation
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful submission
      setSubmitStatus('success');
      setFormData({
        user_name: '',
        user_email: '',
        subject: '',
        message: '',
        plant_interest: ''
      });
      
      // Clear success message after 5 seconds
      setTimeout(() => setSubmitStatus(''), 5000);
    } catch (error) {
      console.error('Submission Error:', error);
      setSubmitStatus('error');
      setErrorMessage('Failed to send message. Please try again or contact us directly.');
      
      // Clear error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('');
        setErrorMessage('');
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center mb-4">
            <Leaf className="w-8 h-8 text-green-600 mr-2" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Get in Touch
            </h1>
            <Leaf className="w-8 h-8 text-green-600 ml-2 transform scale-x-[-1]" />
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions about our plants or need gardening advice? We'd love to help you grow your green paradise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="bg-gradient-to-br from-green-700 to-emerald-800 rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-6 flex items-center">
                <MessageCircle className="w-8 h-8 mr-3 text-green-300" />
                Let's Connect
              </h2>
              <p className="text-green-100 text-lg mb-8 leading-relaxed">
                Whether you're a seasoned gardener or just starting your plant journey, 
                our team is here to support you every step of the way.
              </p>

              <div className="space-y-6">
                <div className="flex items-center group hover:bg-white/10 p-4 rounded-xl transition-all duration-300 hover:translate-x-2">
                  <div className="bg-green-600 p-3 rounded-xl mr-4 group-hover:bg-green-500 transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-green-200">+ (256) 22 123 4567</p>
                  </div>
                </div>

                <div className="flex items-center group hover:bg-white/10 p-4 rounded-xl transition-all duration-300 hover:translate-x-2">
                  <div className="bg-green-600 p-3 rounded-xl mr-4 group-hover:bg-green-500 transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-green-200">hello@plantvitrine.com</p>
                  </div>
                </div>

                <div className="flex items-center group hover:bg-white/10 p-4 rounded-xl transition-all duration-300 hover:translate-x-2">
                  <div className="bg-green-600 p-3 rounded-xl mr-4 group-hover:bg-green-500 transition-colors">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Visit Our Greenhouse</p>
                    <p className="text-green-200">+1 (555) 123-PLANT</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
                <h3 className="font-bold mb-2 text-green-200">Business Hours</h3>
                <div className="text-sm text-green-100 space-y-1">
                  <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                  <p>Saturday: 9:00 AM - 6:00 PM</p>
                  <p>Sunday: 10:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-t-3xl"></div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Send us a Message</h2>
            <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you as soon as possible.</p>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-100 border border-green-300 rounded-xl">
                <p className="text-green-800 font-medium flex items-center">
                  <Leaf className="w-5 h-5 mr-2" />
                  Thank you! Your message has been sent successfully. We'll get back to you soon!
                </p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-100 border border-red-300 rounded-xl">
                <p className="text-red-800 font-medium">
                  {errorMessage}
                </p>
              </div>
            )}

            <form ref={form} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="user_name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="user_name"
                    name="user_name"
                    value={formData.user_name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-0 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="user_email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="user_email"
                    name="user_email"
                    value={formData.user_email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-0 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-0 transition-colors duration-200 bg-gray-50 focus:bg-white"
                    placeholder="Plant care inquiry"
                  />
                </div>
                
                <div>
                  <label htmlFor="plant_interest" className="block text-sm font-semibold text-gray-700 mb-2">
                    Plant Interest
                  </label>
                  <select
                    id="plant_interest"
                    name="plant_interest"
                    value={formData.plant_interest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-0 transition-colors duration-200 bg-gray-50 focus:bg-white"
                  >
                    <option value="">Select a category</option>
                    <option value="houseplants">Houseplants</option>
                    <option value="succulents">Succulents</option>
                    <option value="outdoor">Outdoor Plants</option>
                    <option value="herbs">Herbs & Vegetables</option>
                    <option value="flowers">Flowering Plants</option>
                    <option value="trees">Trees & Shrubs</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-0 transition-colors duration-200 bg-gray-50 focus:bg-white resize-none"
                  placeholder="Tell us about your gardening needs, questions, or how we can help you..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Additional Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Advice</h3>
            <p className="text-gray-600">Get personalized plant care tips from our experienced horticulturists.</p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quick Response</h3>
            <p className="text-gray-600">We typically respond to all inquiries within 24 hours.</p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Visit Our Showroom</h3>
            <p className="text-gray-600">Come see our extensive collection of plants in person.</p>
          </div>
        </div>
      </div>
    </section>
  );
}