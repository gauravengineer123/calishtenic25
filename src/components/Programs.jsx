import React from 'react';

export default function Programs({ setShowPageModal, setSelectedPage }) {
  const handleProgramClick = (page) => {
    setSelectedPage(page);
    setShowPageModal(true);
  };

  return (
    <section id="options" className="py-16 bg-white">
      <div className="container-custom">
        <h2 className="text-center text-4xl font-bold mb-10">Explore Our Programs</h2>
        <div className="grid md:grid-cols-3 gap-8 container-custom">
        <div 
          className="option-card p-6 bg-gray-50 rounded-xl shadow-lg text-center cursor-pointer"
          onClick={() => handleProgramClick('beginner')}
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="option-icon animated-vector text-6xl text-primary mb-4">
            <i className="fas fa-seedling"></i>
          </div>
          <h3 className="text-xl font-bold mb-2">Beginner Program</h3>
          <p className="text-gray-700">Perfect for those just starting their calisthenics journey. Learn the fundamentals and build a strong foundation.</p>
        </div>

        <div 
          className="option-card p-6 bg-gray-50 rounded-xl shadow-lg text-center cursor-pointer"
          onClick={() => handleProgramClick('intermediate')}
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="option-icon animated-vector text-6xl text-primary mb-4">
            <i className="fas fa-fire"></i>
          </div>
          <h3 className="text-xl font-bold mb-2">Intermediate Program</h3>
          <p className="text-gray-700">Take your skills to the next level with more challenging exercises and techniques.</p>
        </div>

        <div 
          className="option-card p-6 bg-gray-50 rounded-xl shadow-lg text-center cursor-pointer"
          onClick={() => handleProgramClick('advanced')}
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="option-icon animated-vector text-6xl text-primary mb-4">
            <i className="fas fa-crown"></i>
          </div>
          <h3 className="text-xl font-bold mb-2">Advanced Program</h3>
          <p className="text-gray-700">Master advanced calisthenics skills like human flags, planches, and one-arm pull-ups.</p>
        </div>
        </div>
      </div>
    </section>
  );
}
