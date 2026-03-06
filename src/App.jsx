import React, { useState, useEffect } from 'react';
import './styles/index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import About from './components/About';
import Classes from './components/Classes';
import Schedule from './components/Schedule';
import DietPlan from './components/DietPlan';
import Pricing from './components/Pricing';
import Trainers from './components/Trainers';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PageModal from './components/modals/PageModal';
import PaymentModal from './components/modals/PaymentModal';
import YouTubeModal from './components/modals/YouTubeModal';

function App() {
  const [showPageModal, setShowPageModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showYoutubeModal, setShowYoutubeModal] = useState(false);
  const [selectedPage, setSelectedPage] = useState('beginner');
  const [selectedPlan, setSelectedPlan] = useState({ name: '', price: 0 });

  return (
    <div className="scroll-smooth">
      <Navbar />
      <Hero />
      <Programs setShowPageModal={setShowPageModal} setSelectedPage={setSelectedPage} />
      <About />
      <Classes />
      <Schedule />
      <DietPlan />
      <Pricing
        setShowPaymentModal={setShowPaymentModal}
        setSelectedPlan={setSelectedPlan}
        setShowYoutubeModal={setShowYoutubeModal}
      />
      <Trainers />
      <Gallery />
      <Testimonials />
      <Blog />
      <FAQ />
      <Contact />
      <Footer />

      {showPageModal && (
        <PageModal
          page={selectedPage}
          onClose={() => setShowPageModal(false)}
          onJoinNow={(name, price) => {
            setSelectedPlan({ name, price });
            setShowPageModal(false);
            setShowPaymentModal(true);
          }}
        />
      )}

      {showPaymentModal && (
        <PaymentModal
          selectedPlan={selectedPlan}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={() => {
            setShowPaymentModal(false);
            setShowYoutubeModal(true);
          }}
        />
      )}

      {showYoutubeModal && (
        <YouTubeModal onClose={() => setShowYoutubeModal(false)} />
      )}
    </div>
  );
}

export default App;
