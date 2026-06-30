
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-arsenal py-4 shadow-2xl' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-white font-serif text-3xl tracking-tighter">
          BJ <span className="text-exodus">MCKAY</span>
        </div>
        <div className="hidden lg:flex gap-10 text-white text-[11px] font-bold uppercase tracking-[0.2em]">
          <a href="#about" className="hover:text-brandBlue transition-colors">The Man</a>
          <a href="#pillars" className="hover:text-brandBlue transition-colors">The Philosophy</a>
          <a href="#speaking" className="hover:text-brandBlue transition-colors">Speaking</a>
          <a href="#ai" className="hover:text-brandBlue transition-colors border-b-2 border-brandBlue pb-1">Leadership AI</a>
          <a href="#contact" className="bg-exodus hover:bg-white hover:text-arsenal px-6 py-2 rounded-full transition-all text-white">Contact</a>
        </div>
        <div className="lg:hidden text-white">
          <i className="fas fa-bars text-2xl"></i>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
