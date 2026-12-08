import React from 'react';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skill from './components/skill';
import Projects from './components/Projects';
import Footer from './components/footer';

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true, wheelMultiplier: 0.95 }}>
      <div className="app-container">
        {/* Simple Gradient Background */}
        <div className="gradient-background"></div>

        <div className="app-content">
          <Navbar />
          <Hero />
          <About />
          <Skill />
          <Projects />
          <Footer />
        </div>
      </div>
    </ReactLenis>
  );
}
