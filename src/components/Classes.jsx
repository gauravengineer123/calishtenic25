import React, { useState, useEffect } from 'react';

const mockClasses = [
  {
    id: 1,
    name: 'Mobility Flow',
    description: 'Improve your flexibility and joint health with dynamic stretching and mobility exercises.',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80',
    level: 'beginner'
  },
  {
    id: 2,
    name: 'Street Workout',
    description: 'Full-body bodyweight training using outdoor equipment like bars and benches.',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80',
    level: 'intermediate'
  },
  {
    id: 3,
    name: 'HIIT Bodyweight',
    description: 'High-intensity interval training focusing on cardiovascular fitness and conditioning.',
    imageUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    level: 'intermediate'
  }
];

export default function Classes() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    setClasses(mockClasses);
  }, []);

  const handleJoinClass = (className) => {
    alert(`You've joined the ${className} class! In a real application, this would take you through the booking process.`);
  };

  return (
    <section id="classes" className="py-16 section-bg">
      <div className="section-header" data-aos="fade-up">
        <h2 className="text-center text-4xl font-bold">Our Calisthenics Classes</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 container-custom">
        {classes.map((cls, index) => (
          <div 
            key={cls.id} 
            className="enhanced-card p-6 bg-white rounded-xl shadow-lg"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <img src={cls.imageUrl} alt={cls.name} className="rounded-lg mb-4 w-full h-48 object-cover" />
            <h3 className="font-bold text-xl mb-2">{cls.name}</h3>
            <p className="text-gray-700 mb-4">{cls.description}</p>
            <div className="flex items-center justify-between">
              <a href="#schedule" className="text-primary font-bold hover:underline">View Schedule →</a>
              <button 
                onClick={() => handleJoinClass(cls.name)}
                className="bg-primary text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700"
              >
                Join Class
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
