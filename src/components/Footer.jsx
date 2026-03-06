import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }
    
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Simulate API call to subscribe
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real application, you would send this to your backend
      console.log('Subscribing email:', email);
      
      // Show success message
      setIsSubmitted(true);
      setEmail('');
      
      // Reset success message after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
      
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-black text-white relative overflow-hidden" data-aos="fade-up">
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-3/4 right-1/4 w-40 h-40 bg-green-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>
      <div className="container-custom grid md:grid-cols-4 gap-8 pt-12 text-center md:text-left">
        <div className="md:col-span-4">
          <h3 className="text-4xl font-bold mb-4">💪 CalisthenicsPro</h3>
          <div className="space-y-2">
            <p className="text-2xl font-semibold underline cursor-pointer hover:text-primary transition-colors" onClick={() => window.location.href = '#about'}>
              Master your body weight.
            </p>
            <div className="text-sm text-gray-400 space-y-1" style={{ fontSize: '13px' }}>
              <p>• Build functional strength using only your body weight</p>
              <p>• Improve flexibility, balance, and coordination</p>
              <p>• No equipment needed - train anywhere, anytime</p>
              <p>• Master fundamental movements: push, pull, squat, hinge</p>
              <p>• Progress from basic to advanced skills</p>
              <p>• Develop impressive strength feats like muscle-ups</p>
              <p>• Enhance body awareness and control</p>
              <p>• Burn fat and build lean muscle simultaneously</p>
              <p>• Train with proper form to prevent injuries</p>
              <p>• Consistency is key - practice regularly</p>
              <p>• Listen to your body and progress at your own pace</p>
              <p>• Join our community for motivation and support</p>
            </div>
          </div>
        </div>
        <div className="md:col-span-2 text-center">
          <h4 className="font-bold mb-4 underline cursor-pointer hover:text-primary transition-colors" onClick={() => window.location.href = '#classes'}>
            Quick Links
          </h4>
          <ul className="space-y-2 inline-block text-left">
            <li 
              className="cursor-pointer text-white hover:text-yellow-400 transition-colors duration-300 relative group"
              onClick={() => window.location.href = '#about'}
            >
              About Us
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li 
              className="cursor-pointer text-white hover:text-yellow-400 transition-colors duration-300 relative group"
              onClick={() => window.location.href = '#classes'}
            >
              Classes
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="cursor-pointer text-white hover:text-yellow-400 transition-colors duration-300 relative group">
              <a href="#pricing" className="block">
                Pricing
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
            <li className="cursor-pointer text-white hover:text-yellow-400 transition-colors duration-300 relative group">
              <a href="#trainers" className="block">
                Trainers
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          </ul>
        </div>
        <div className="md:col-span-2 text-center">
          <h4 className="font-bold mb-4">Support</h4>
          <ul className="space-y-2 inline-block text-left">
            <li className="cursor-pointer text-white hover:text-yellow-400 transition-colors duration-300 relative group">
              <a href="#faq" className="block">
                FAQ
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
            <li className="cursor-pointer text-white hover:text-yellow-400 transition-colors duration-300 relative group">
              <a href="#contact" className="block">
                Contact Us
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
            <li className="cursor-pointer text-white hover:text-yellow-400 transition-colors duration-300 relative group">
              <a href="#" className="block">
                Privacy Policy
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
            <li className="cursor-pointer text-white hover:text-yellow-400 transition-colors duration-300 relative group">
              <a href="#" className="block">
                Terms of Service
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <h4 className="font-bold mb-4 text-2xl" data-aos="fade-right">Stay Updated</h4>
          <p className="text-gray-400 mb-6" data-aos="fade-right" data-aos-delay="100">Join our newsletter for exclusive calisthenics tips, workout plans, and community updates.</p>
          <form onSubmit={handleSubmit} className="mt-4 flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="200">
            <div className="flex-1 relative group max-w-md">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 rounded-lg text-black border-2 border-gray-300 focus:border-primary focus:outline-none transition-all duration-300 group-hover:border-gray-400 relative z-10"
                placeholder="Your Email Address" 
                disabled={isSubmitting}
                style={{ zIndex: 10 }}
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
            </button>
          </form>
          
          {/* Success Message */}
          {isSubmitted && (
            <div className="mt-4 p-4 bg-green-500/20 border border-green-500 rounded-lg animate-in slide-in-from-top-2 duration-500 shadow-lg">
              <p className="text-green-400 font-semibold text-center">✅ Thank you for subscribing! Welcome to the CalisthenicsPro community.</p>
            </div>
          )}
          
          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-500/20 border border-red-500 rounded-lg animate-in slide-in-from-top-2 duration-500 shadow-lg">
              <p className="text-red-400 font-semibold text-center">❌ {error}</p>
            </div>
          )}
          
          <p className="text-xs text-gray-500 mt-2" data-aos="fade-left" data-aos-delay="300" style={{ fontSize: '13px' }}>We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </div>
      <div className="text-center mt-8 border-t border-gray-800 pt-4">
        <p>&copy; 2025 Calisthenics Project in React.js + Vite. All rights reserved. Designed with ❤️ by Gaurav Malviya (Full Stack Developer-Batch-2025)</p>
        <p className="text-sm text-gray-400 mt-2">✨ Modern Design & Development ✨</p>
      </div>
      
      {/* Footer background elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-red-500 to-orange-500"></div>
      <div className="absolute bottom-4 left-4 w-2 h-2 bg-white rounded-full opacity-50"></div>
      <div className="absolute bottom-4 right-4 w-2 h-2 bg-white rounded-full opacity-50"></div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full opacity-30"></div>
    </footer>
  );
}
