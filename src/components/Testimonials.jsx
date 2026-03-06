import React from 'react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rakesh Sharma',
      text: '"I never thought I could do a pull-up, but coaches at CalisthenicsPro helped me get my first one in just 2 months! This community is amazing."',
      rating: 5
    },
    {
      name: 'Priya Patel',
      text: '"The structured progression plans are a game-changer. I\'ve achieved more in the last 6 months than I did in years of going to a traditional gym."',
      rating: 5
    },
    {
      name: 'Amit Singh',
      text: '"CalisthenicsPro has given me a new sense of confidence and strength. I love being able to workout anywhere and feel connected to my body."',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="section-header" data-aos="fade-up">
        <h2 className="text-center text-4xl font-bold">What Our Athletes Say</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 container-custom">
        {testimonials.map((testimonial, index) => (
          <div 
            key={index}
            className="bg-gray-50 p-6 rounded-xl shadow-lg"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="flex mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <i key={i} className="fas fa-star text-primary"></i>
              ))}
            </div>
            <p className="text-gray-700 mb-4">{testimonial.text}</p>
            <p className="font-bold">- {testimonial.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
