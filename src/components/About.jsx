import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 section-bg">
      <div className="container-custom">
        <h2 className="text-center text-4xl font-bold mb-10">About CalisthenicsPro</h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="mobile-mockup mx-auto" data-aos="fade-right">
          <div className="mobile-screen">
            <div className="mobile-notch"></div>
            <video className="mobile-video" autoPlay muted loop>
              <source src="/Website progressive programs 5mpbs 640.ed9cbd3b.webm" type="video/webm" />
            </video>
          </div>
        </div>
        <div data-aos="fade-left">
          <h3 className="text-3xl font-bold mb-4">More Than Just a Workout</h3>
          <p className="text-gray-700 mb-4">
            Calisthenics is a community dedicated to the art of bodyweight training. We believe that true strength comes from within, and our mission is to help you unlock your full physical potential.
          </p>
          <p className="text-gray-700 mb-4">
            Whether you're a complete beginner learning your first pull-up or an advanced athlete aiming for a human flag, our expert coaches and supportive community are here to guide you every step of the way.
          </p>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li><i className="fas fa-check-circle text-primary mr-2"></i> Outdoor & indoor workout zones</li>
            <li><i className="fas fa-check-circle text-primary mr-2"></i> Expert calisthenics coaching</li>
            <li><i className="fas fa-check-circle text-primary mr-2"></i> Structured progression plans</li>
            <li><i className="fas fa-check-circle text-primary mr-2"></i> A motivating and supportive community</li>
          </ul>
        </div>
        </div>
      </div>
    </section>
  );
}
