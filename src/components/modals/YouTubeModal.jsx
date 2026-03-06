import React from 'react';

export default function YouTubeModal({ onClose }) {
  const videos = [
    'kpZkH2z1yE0',
    'IODxDxX7oi4',
    'eGo4IYlbE5g',
    'J8rYpk3q2kU',
    'ultWZbUMPL8'
  ];

  return (
    <div className="page-modal active flex items-center justify-center p-4">
      <div className="page-content max-w-6xl w-full">
        <span 
          className="close-modal cursor-pointer text-2xl text-gray-600 hover:text-primary absolute top-4 right-4"
          onClick={onClose}
        >
          &times;
        </span>
        
        <h2 className="text-3xl font-bold mb-6 text-primary">Calisthenics Training Videos</h2>
        
        <div className="space-y-6">
          {videos.map((videoId, index) => (
            <div key={index} className="youtube-video">
              <iframe 
                src={`https://www.youtube.com/embed/${videoId}`}
                title={`YouTube video player ${index + 1}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-96"
              ></iframe>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-gray-600">These videos will help you get started with your calisthenics journey. Make sure to practice regularly and follow proper form!</p>
        </div>
      </div>
    </div>
  );
}
