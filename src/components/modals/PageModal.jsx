import React from 'react';

export default function PageModal({ page, onClose, onJoinNow }) {
  let content = '';

  const programContent = {
    beginner: {
      title: 'Beginner Program',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80',
      description: 'Our beginner program is designed for those who are new to calisthenics or returning after a long break. We focus on building a solid foundation with proper form and progressive exercises.',
      topics: [
        'Basic bodyweight exercises (push-ups, squats, planks)',
        'Proper form and technique',
        'Progressive training methods',
        'Flexibility and mobility exercises',
        'How to structure your workouts'
      ],
      plan: 'Beginner',
      price: '999'
    },
    intermediate: {
      title: 'Intermediate Program',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      description: 'Our intermediate program is for those who have mastered the basics and are ready for more challenging exercises. We focus on developing strength, skill, and control.',
      topics: [
        'Advanced variations of basic exercises',
        'Introduction to skills like handstands and L-sits',
        'Strength and conditioning protocols',
        'Intermediate flexibility and mobility',
        'How to overcome plateaus'
      ],
      plan: 'Intermediate',
      price: '1999'
    },
    advanced: {
      title: 'Advanced Program',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80',
      description: 'Our advanced program is for experienced athletes looking to master impressive calisthenics skills. We focus on elite-level strength, skill development, and performance.',
      topics: [
        'Advanced skills like human flags, planches, and one-arm pull-ups',
        'Specialized training protocols for skill development',
        'Advanced programming and periodization',
        'Competition preparation (if interested)',
        'How to create personalized training plans'
      ],
      plan: 'Advanced',
      price: '3999'
    }
  };

  const program = programContent[page];

  return (
    <div className="page-modal active flex items-center justify-center p-4">
      <div className="page-content max-w-4xl w-full">
        <span 
          className="close-modal cursor-pointer text-2xl text-gray-600 hover:text-primary absolute top-4 right-4"
          onClick={onClose}
        >
          &times;
        </span>
        
        <h2 className="text-3xl font-bold mb-6 text-primary">{program.title}</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <img src={program.image} className="rounded-lg mb-4 w-full h-64 object-cover" alt={program.title} />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Program Details</h3>
            <p className="mb-4">{program.description}</p>
            <h4 className="font-bold mb-2">What you'll learn:</h4>
            <ul className="list-disc pl-5 mb-6">
              {program.topics.map((topic, index) => (
                <li key={index} className="mb-2">{topic}</li>
              ))}
            </ul>
            <button 
              onClick={() => onJoinNow(program.plan, program.price)}
              className="btn-primary px-6 py-3 rounded-lg font-bold hover:bg-red-700"
            >
              Join Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
