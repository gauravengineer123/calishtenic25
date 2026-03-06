import React, { useState } from 'react';

export default function Schedule() {
  const [activeFilter, setActiveFilter] = useState('all');

  const scheduleData = [
    { day: 'Monday', classes: [
      { time: '6:00 AM', name: 'Mobility Flow', color: 'bg-primary' },
      { time: '5:00 PM', name: 'Street Workout', color: 'bg-blue-500' },
      { time: '7:00 PM', name: 'HIIT Bodyweight', color: 'bg-green-500' }
    ]},
    { day: 'Tuesday', classes: [
      { time: '6:00 AM', name: 'Calisthenics Fundamentals', color: 'bg-purple-500' },
      { time: '5:00 PM', name: 'Handstand Training', color: 'bg-yellow-500' },
      { time: '7:00 PM', name: 'Advanced Skills', color: 'bg-red-500' }
    ]},
    { day: 'Wednesday', classes: [
      { time: '6:00 AM', name: 'Mobility Flow', color: 'bg-primary' },
      { time: '5:00 PM', name: 'Street Workout', color: 'bg-blue-500' },
      { time: '7:00 PM', name: 'HIIT Bodyweight', color: 'bg-green-500' }
    ]},
    { day: 'Thursday', classes: [
      { time: '6:00 AM', name: 'Calisthenics Fundamentals', color: 'bg-purple-500' },
      { time: '5:00 PM', name: 'Handstand Training', color: 'bg-yellow-500' },
      { time: '7:00 PM', name: 'Advanced Skills', color: 'bg-red-500' }
    ]},
    { day: 'Friday', classes: [
      { time: '6:00 AM', name: 'HIIT Bodyweight', color: 'bg-green-500' },
      { time: '5:00 PM', name: 'Rings & Parallettes', color: 'bg-indigo-500' },
      { time: '7:00 PM', name: 'Flexibility & Stretching', color: 'bg-pink-500' }
    ]}
  ];

  return (
    <section id="schedule" className="py-16 bg-white">
      <h2 className="text-center text-4xl font-bold mb-10">Class Schedule</h2>
      <div className="container-custom">
        <div className="grid grid-cols-5 gap-4">
          {scheduleData.map((day, dayIndex) => (
            <div key={dayIndex} className="schedule-day bg-gray-50">
              <div className="schedule-day-header">{day.day}</div>
              {day.classes.map((cls, clsIndex) => (
                <div 
                  key={clsIndex}
                  className={`schedule-slot ${cls.color} m-2 p-2 rounded text-white text-xs cursor-pointer hover:shadow-lg hover:scale-105 transition-all`}
                  style={{ top: `${(clsIndex + 1) * 80}px` }}
                >
                  <i className="fas fa-running mr-1"></i>{cls.name}
                </div>
              ))}
            </div>
          ))}
        </div>
        
        <div className="mt-8 flex justify-center space-x-4 flex-wrap gap-4">
          <button 
            className={`px-4 py-2 rounded-lg font-bold ${activeFilter === 'all' ? 'bg-primary text-white' : 'bg-gray-300 text-gray-700'}`}
            onClick={() => setActiveFilter('all')}
          >
            All Classes
          </button>
          <button 
            className={`px-4 py-2 rounded-lg font-bold ${activeFilter === 'beginner' ? 'bg-primary text-white' : 'bg-gray-300 text-gray-700'}`}
            onClick={() => setActiveFilter('beginner')}
          >
            Beginner
          </button>
          <button 
            className={`px-4 py-2 rounded-lg font-bold ${activeFilter === 'intermediate' ? 'bg-primary text-white' : 'bg-gray-300 text-gray-700'}`}
            onClick={() => setActiveFilter('intermediate')}
          >
            Intermediate
          </button>
          <button 
            className={`px-4 py-2 rounded-lg font-bold ${activeFilter === 'advanced' ? 'bg-primary text-white' : 'bg-gray-300 text-gray-700'}`}
            onClick={() => setActiveFilter('advanced')}
          >
            Advanced
          </button>
        </div>
      </div>
    </section>
  );
}
