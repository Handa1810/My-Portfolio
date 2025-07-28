import React, { useState, useEffect } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import LatestUpdates from './components/LatestUpdates';
import Certificates from './components/Certificates';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import ViewAllUpdates from './components/ViewAllUpdates';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showAllUpdates, setShowAllUpdates] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewAllUpdates = () => {
    setShowAllUpdates(true);
  };

  const handleBackToPortfolio = () => {
    setShowAllUpdates(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'updates', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (showAllUpdates) {
    return (
      <div className="min-h-screen bg-black text-white relative">
        <AnimatedBackground />
        <div className="relative z-10">
          <ViewAllUpdates onBack={handleBackToPortfolio} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white relative">
      <AnimatedBackground />
      <Header activeSection={activeSection} scrollToSection={scrollToSection} />
      <main className="relative z-10">
        <Hero scrollToSection={scrollToSection} />
        <About />
        <Projects />
        <LatestUpdates onViewAll={handleViewAllUpdates} />
        <Certificates />
        <Timeline />
        <Contact />
      </main>
    </div>
  );
}

export default App;