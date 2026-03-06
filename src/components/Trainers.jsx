import React, { useState, useEffect } from 'react';

const mockTrainers = [
  {
    id: 1,
    name: 'Raj Kumar',
    specialty: 'Strength & Conditioning',
    imageUrl: 'https://images.unsplash.com/photo-1570147088989-e3a8892f573d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
  },
  {
    id: 2,
    name: 'Priya Singh',
    specialty: 'Mobility & Flexibility',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
  },
  {
    id: 3,
    name: 'Amit Patel',
    specialty: 'Advanced Skills',
    imageUrl: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
  }
];

export default function Trainers() {
  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    setTrainers(mockTrainers);
  }, []);

  return (
    <section id="trainers" className="py-16 bg-white">
      <div className="section-header" data-aos="fade-up">
        <h2 className="text-center text-4xl font-bold">Meet Our Calisthenics Experts</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 container-custom">
        {trainers.map((trainer, index) => (
          <div 
            key={trainer.id}
            className="enhanced-card p-6 bg-gray-50 rounded-xl shadow-lg text-center relative overflow-hidden group"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <div className="trainer-overlay absolute inset-0 bg-black/70 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity">
              <h3 className="text-xl font-bold mb-2 text-white">{trainer.name}</h3>
              <p className="text-white mb-4">{trainer.specialty}</p>
              <div className="flex justify-center space-x-3">
                <a href="#" className="text-white hover:text-primary"><i className="fab fa-youtube"></i></a>
                <a href="#" className="text-white hover:text-primary"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
            <img src={trainer.imageUrl} alt={trainer.name} className="rounded-lg mb-4 mx-auto w-full h-64 object-cover" />
            <h3 className="font-bold text-xl">{trainer.name}</h3>
            <p className="text-gray-600">{trainer.specialty}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
