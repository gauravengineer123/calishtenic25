import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id.replace('contact-', '')]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 section-bg">
      <div className="section-header" data-aos="fade-up">
        <h2 className="text-center text-4xl font-bold">Contact Us</h2>
      </div>
      <div className="container-custom grid md:grid-cols-2 gap-10">
        <div data-aos="fade-right">
          <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
          <p className="text-gray-700 mb-4">Have a question? Want to book a trial class? We'd love to hear from you. Send us a message and we'll get back to you as soon as possible.</p>
          <div className="space-y-2">
            <p><i className="fas fa-map-marker-alt text-primary mr-2"></i> Miracle-IT, Ratlam, Calisthenics City, India 12345</p>
            <p><i className="fas fa-phone-alt text-primary mr-2"></i> +91 8982702667</p>
            <p><i className="fas fa-envelope text-primary mr-2"></i> info@calisthenicspro.com</p>
          </div>
          <div className="mt-6">
            <h4 className="font-bold mb-2">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-700 hover:text-primary"><i className="fab fa-facebook-f fa-2x"></i></a>
              <a href="#" className="text-gray-700 hover:text-primary"><i className="fab fa-youtube fa-2x"></i></a>
              <a href="#" className="text-gray-700 hover:text-primary"><i className="fab fa-instagram fa-2x"></i></a>
            </div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg space-y-4" data-aos="fade-left">
          <input 
            type="text" 
            id="contact-name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
            placeholder="Your Name" 
            required 
          />
          <input 
            type="email" 
            id="contact-email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
            placeholder="Your Email" 
            required 
          />
          <textarea 
            id="contact-message"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
            rows="4" 
            placeholder="Your Message" 
            required
          ></textarea>
          <button type="submit" className="w-full btn-primary py-3 rounded-lg font-bold hover:bg-red-700">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
