import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from './components/Navigation';
import Cover from './sections/Cover';
import Index from './sections/Index';
import HowWeRead from './sections/HowWeRead';
import Origin from './sections/Origin';
import FlavourStudies from './sections/FlavourStudies';
import Ingredients from './sections/Ingredients';
import WorkingNotes from './sections/WorkingNotes';
import About from './sections/About';

import './index.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        e.preventDefault();
        const id = anchor.getAttribute('href')?.slice(1);
        if (id) {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div className="relative">
      {/* Paper Texture Overlay */}
      <div className="paper-texture" />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative">
        <Cover />
        
        <div id="index">
          <Index />
        </div>
        
        <HowWeRead />
        
        <Origin />
        
        <div id="studies">
          <FlavourStudies />
        </div>
        
        <div id="compounds">
          <Ingredients />
        </div>
        
        <div id="notes">
          <WorkingNotes />
        </div>
        
        <About />
      </main>
    </div>
  );
}

export default App;
