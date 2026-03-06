import React, { useState, useEffect } from 'react';

const mockGallery = [
  { id: 1, url: '/images/cablecst.webp', category: 'workout' },
  { id: 2, url: '/images/cali1.png', category: 'workout' },
  { id: 3, url: '/images/CALISTHENICS-1024x576.webp', category: 'skills' },
  { id: 4, url: '/images/Calisthenics-Workout-Template-A-1536x864.webp', category: 'workout' },
  { id: 5, url: '/images/Calisthenics-Workout-Template-B-1536x864.webp', category: 'workout' },
  { id: 6, url: '/images/celis.webp', category: 'community' },
  { id: 7, url: '/images/cstht.jpg', category: 'skills' },
  { id: 8, url: '/images/exo-calisthenics.jpg', category: 'skills' },
  { id: 9, url: '/images/gallery-3.jpg.webp', category: 'community' },
  { id: 10, url: '/images/GORNATIONPremiumParallettesACTIVEPhilippLean_1_2000x-788x1024.webp', category: 'workout' },
  { id: 11, url: '/images/Perfect-Home-Workout-Template-A-advanced-1536x864.webp', category: 'workout' },
  { id: 12, url: '/images/Perfect-Home-Workout-Template-B-Advanced-1536x864.webp', category: 'workout' },
  { id: 13, url: '/images/Perfect-Home-Workout-Template-Calendar-1536x880.webp', category: 'community' },
  { id: 14, url: '/images/Sequence-01.00_00_02_13.Still005-1024x734.jpg', category: 'community' },
  { id: 15, url: '/images/skin-the-cats-768x598.jpg.webp', category: 'skills' },
  { id: 16, url: '/images/Spiderman-Crawls_0.JPG.webp', category: 'skills' },
  { id: 17, url: '/images/unnamed-10-1536x710-1.webp', category: 'workout' }
];

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [filter, setFilter] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [filteredGallery, setFilteredGallery] = useState([]);

  useEffect(() => {
    setGallery(mockGallery);
    setFilteredGallery(mockGallery);
  }, []);

  // Auto-scroll slider
  useEffect(() => {
    if (filteredGallery.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => 
        (prevIndex + 1) % filteredGallery.length
      );
    }, 4000); // 4 seconds - slow animation
    
    return () => clearInterval(interval);
  }, [filteredGallery]);

  // Update filtered gallery and reset slide index when filter changes
  useEffect(() => {
    const filtered = filter === 'all' 
      ? gallery 
      : gallery.filter(img => img.category === filter);
    setFilteredGallery(filtered);
    setCurrentSlideIndex(0);
  }, [filter, gallery]);

  const nextSlide = () => {
    setCurrentSlideIndex((prevIndex) => 
      (prevIndex + 1) % filteredGallery.length
    );
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prevIndex) => 
      (prevIndex - 1 + filteredGallery.length) % filteredGallery.length
    );
  };

  const goToSlide = (index) => {
    setCurrentSlideIndex(index);
  };

  return (
    <section id="gallery" className="py-16 section-bg">
      <div className="section-header" data-aos="fade-up">
        <h2 className="text-center text-4xl font-bold">Gallery</h2>
      </div>
      
      <div className="gallery-filter container-custom flex justify-center flex-wrap" data-aos="fade-up">
        <button 
          className={`px-4 py-2 rounded-full mx-2 mb-2 transition-all ${filter === 'all' ? 'bg-primary text-white' : 'bg-gray-300'}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={`px-4 py-2 rounded-full mx-2 mb-2 transition-all ${filter === 'workout' ? 'bg-primary text-white' : 'bg-gray-300'}`}
          onClick={() => setFilter('workout')}
        >
          Workouts
        </button>
        <button 
          className={`px-4 py-2 rounded-full mx-2 mb-2 transition-all ${filter === 'skills' ? 'bg-primary text-white' : 'bg-gray-300'}`}
          onClick={() => setFilter('skills')}
        >
          Skills
        </button>
        <button 
          className={`px-4 py-2 rounded-full mx-2 mb-2 transition-all ${filter === 'community' ? 'bg-primary text-white' : 'bg-gray-300'}`}
          onClick={() => setFilter('community')}
        >
          Community
        </button>
      </div>

      {/* Image Slider */}
      {filteredGallery.length > 0 && (
        <div className="container-custom mt-12 mb-12" data-aos="fade-up">
          <div className="relative bg-black rounded-lg overflow-hidden shadow-2xl group">
            {/* Main Image Container */}
            <div className="relative w-full h-96 md:h-[500px] overflow-hidden">
              {filteredGallery.map((img, index) => (
                <div
                  key={img.id}
                  className={`absolute w-full h-full transition-opacity duration-1000 ease-in-out ${
                    index === currentSlideIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Previous Button */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
              title="Previous"
            >
              ❮
            </button>

            {/* Next Button */}
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
              title="Next"
            >
              ❯
            </button>

            {/* Slide Counter */}
            <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
              {currentSlideIndex + 1} / {filteredGallery.length}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6 flex-wrap">
            {filteredGallery.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlideIndex
                    ? 'bg-primary w-8'
                    : 'bg-gray-400 hover:bg-gray-600'
                }`}
                title={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Thumbnail Grid */}
      <div className="grid md:grid-cols-4 gap-4 container-custom mt-8">
        {filteredGallery.map((img, index) => (
          <div 
            key={img.id}
            className={`cursor-pointer overflow-hidden rounded-lg transition-all border-2 ${
              index === currentSlideIndex 
                ? 'border-primary shadow-lg scale-105' 
                : 'border-transparent'
            }`}
            onClick={() => goToSlide(index)}
            data-aos="fade-up"
            data-aos-delay={index * 50}
          >
            <img 
              src={img.url} 
              alt={`Thumbnail ${index + 1}`} 
              className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform"
            />
          </div>
        ))}
      </div>

      {lightboxImage && (
        <div 
          className="lightbox active"
          onClick={() => setLightboxImage(null)}
        >
          <img 
            src={lightboxImage} 
            alt="Lightbox" 
            className="lightbox-content max-w-4xl max-h-4xl rounded-lg"
          />
        </div>
      )}
    </section>
  );
}