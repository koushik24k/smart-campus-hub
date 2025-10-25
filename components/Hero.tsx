
import React, { useEffect, useRef } from 'react';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroElement = heroRef.current;
    if (!heroElement) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { top, left } = heroElement.getBoundingClientRect();
      heroElement.style.setProperty('--x', `${clientX - left}px`);
      heroElement.style.setProperty('--y', `${clientY - top}px`);
    };

    heroElement.addEventListener('mousemove', handleMouseMove);
    return () => {
      heroElement.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features');
    featuresSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={heroRef}
      className="relative h-screen flex items-center justify-center text-center overflow-hidden"
    >
      <div className="absolute inset-0 animated-gradient z-0"></div>
      <div 
        className="pointer-events-none absolute inset-0 z-10"
        style={{ background: 'radial-gradient(circle at var(--x) var(--y), transparent 10%, rgba(10, 10, 20, 0.9) 50%)' }}
      ></div>
      <div className="relative z-20 px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-4 fade-in-up">
          KLH Smart Campus Hub
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl text-indigo-300 font-light mb-8 max-w-4xl mx-auto fade-in-up delay-200">
          Where Campus Life Comes Alive!
        </p>
        <p className="text-base md:text-lg text-gray-300 mb-12 max-w-2xl mx-auto fade-in-up delay-400">
          Your all-in-one digital companion designed to connect, empower, and simplify campus life.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 fade-in-up delay-500">
          <button 
            onClick={scrollToFeatures}
            className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-indigo-600/40"
          >
            Explore Features
          </button>
          <button className="w-full sm:w-auto bg-gray-700/50 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-600/70 border border-gray-600 backdrop-blur-sm transition-all duration-300 transform hover:scale-105">
            Get Started
          </button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;