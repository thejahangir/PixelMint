import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Trust from './components/Trust';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Work from './components/Work';
import Process from './components/Process';
import AIVisualizer from './components/AIVisualizer';
import Testimonials from './components/Testimonials';
import Insights from './components/Insights';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  // Activate scroll-triggered fade reveals across the page
  useScrollReveal();

  return (
    <>
      {/* Background visual layers */}
      <div className="mesh-gradient-bg"></div>
      <div className="ambient-glow glow-blue" style={{ top: '10%', left: '-10%' }}></div>
      <div className="ambient-glow glow-magenta" style={{ top: '40%', right: '-10%' }}></div>
      <div className="ambient-glow glow-orange" style={{ top: '70%', left: '30%' }}></div>

      <Navbar />
      
      <main>
        <Hero />
        <Trust />
        <Services />
        <WhyUs />
        <Work />
        <Process />
        <AIVisualizer />
        <Testimonials />
        <Insights />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
