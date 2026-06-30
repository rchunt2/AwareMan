
import React, { useState, useEffect } from 'react';

const words = ['Awareness', 'Detachment', 'Clarity'];

const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % words.length);
        setFade(true);
      }, 500); // Half second fade out before switching
    }, 3500); // Total duration per word

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center hero-gradient text-white overflow-hidden" style={{ backgroundImage: "linear-gradient(to right, rgba(10, 15, 29, 0.95), rgba(10, 15, 29, 0.6)), url('images/DSC03528.jpg')" }}>
      <div className="max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="max-w-4xl">
          <h2 className="text-exodus uppercase tracking-[0.3em] font-bold mb-4 animate-fade-in text-sm">Faith | Fitness | Leadership</h2>
          <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-tight min-h-[1.2em]">
            Lead with <br />
            <span 
              className={`italic font-serif text-slate-100 transition-all duration-700 ease-in-out inline-block ${
                fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {words[index]}
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
            An integrated path for the modern leader. Unpacking the drives of the mind, the stewardship of the body, and the life of the soul.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <a href="#contact" className="bg-exodus hover:bg-[#d14d24] text-white px-10 py-4 rounded-full font-bold text-center transition-all shadow-lg shadow-exodus/20">
              Request a Conversation
            </a>
            <a href="#about" className="bg-white/5 hover:bg-white/10 text-white px-10 py-4 rounded-full font-bold text-center backdrop-blur-md border border-white/20 transition-all">
              My Ethos
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
        <i className="fas fa-arrow-down text-xl text-white"></i>
      </div>
      
      {/* Subtle background element to emphasize brandBlue without drowning it out */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brandBlue/10 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
    </section>
  );
};

export default Hero;
