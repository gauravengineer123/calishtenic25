import React, { useState, useEffect } from 'react';

const mockPricing = [
  {
    id: 1,
    name: 'Starter',
    price: 999,
    popular: false,
    features: [
      'Access to 5 classes per month',
      'Basic workout guides',
      'Community forum access',
      'Email support'
    ]
  },
  {
    id: 2,
    name: 'Professional',
    price: 1999,
    popular: true,
    features: [
      'Unlimited class access',
      'Personalized coaching',
      'Progress tracking app',
      'Monthly progress check-ins',
      'Priority support'
    ]
  },
  {
    id: 3,
    name: 'Elite',
    price: 3999,
    popular: false,
    features: [
      'Everything in Professional',
      '1-on-1 coaching sessions',
      'Custom training programs',
      'Video form analysis',
      '24/7 VIP support'
    ]
  }
];

export default function Pricing({ setShowPaymentModal, setSelectedPlan, setShowYoutubeModal }) {
  const [pricing, setPricing] = useState([]);

  useEffect(() => {
    setPricing(mockPricing);
  }, []);

  const handleJoinNow = (plan) => {
    setSelectedPlan({ name: plan.name, price: plan.price });
    setShowPaymentModal(true);
  };

  const handleFreeYouTube = () => {
    setShowYoutubeModal(true);
  };

  return (
    <section id="pricing" className="py-16 section-bg">
      <div className="section-header" data-aos="fade-up">
        <h2 className="text-center text-4xl font-bold">Membership Plans</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 container-custom">
        {pricing.map((plan, index) => (
          <div 
            key={plan.id}
            className={`pricing-card p-8 bg-white rounded-xl shadow-lg text-center ${plan.popular ? 'featured' : ''}`}
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            {plan.popular && (
              <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-bold inline-block mb-4">
                Most Popular
              </span>
            )}
            <h3 className="text-2xl font-bold mt-4 mb-2">{plan.name}</h3>
            <p className="text-4xl font-bold mb-4">₹{plan.price} <span className="text-lg text-gray-600">/ month</span></p>
            <ul className="text-left text-gray-700 mb-6 space-y-2">
              {plan.features.map((feature, idx) => (
                <li key={idx}><i className="fas fa-check text-primary mr-2"></i>{feature}</li>
              ))}
            </ul>
            <button 
              onClick={() => handleJoinNow(plan)}
              className="btn-primary px-8 py-3 rounded-lg font-bold w-full hover:bg-red-800"
            >
              Join Now
            </button>
          </div>
        ))}
      </div>
      
      <div className="container-custom mt-12" data-aos="fade-up">
        <div className="free-subscription">
          <h3 className="text-2xl font-bold mb-4">Can't Commit to a Plan?</h3>
          <p className="mb-6">Get free access to our curated YouTube calisthenics exercise videos. No subscription required!</p>
          <button 
            onClick={handleFreeYouTube}
            className="bg-white text-orange-500 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
          >
            <i className="fab fa-youtube mr-2"></i>Watch Free Exercises
          </button>
        </div>
      </div>
    </section>
  );
}
