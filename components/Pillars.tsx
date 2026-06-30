
import React from 'react';
import { PILLARS } from '../constants';

const Pillars: React.FC = () => {
  return (
    <section id="pillars" className="py-32 bg-arsenal text-white">
      <div className="max-w-7xl mx-auto px-6 text-center mb-20">
        <h2 className="text-exodus text-sm font-bold uppercase tracking-[0.4em] mb-6">The Trinity of Leadership</h2>
        <h3 className="text-4xl md:text-6xl font-bold mb-6 font-serif">Integration, not Isolation.</h3>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light">
          We move beyond surface-level performance to the depths of who you were created to be.
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {PILLARS.map((pillar, idx) => (
          <div 
            key={idx} 
            className="p-10 rounded-3xl border border-white/5 hover:border-brandBlue/30 transition-all group bg-white/[0.02] relative overflow-hidden h-full flex flex-col"
          >
            {/* Background image for Fitness pillar */}
            {pillar.title === "Fitness" && (
              <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity grayscale pointer-events-none">
                <img src="images/DSC03510.jpg" alt="Fitness Pillar" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-arsenal/60"></div>
              </div>
            )}
            
            <div className="relative z-10">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <i className={`fas ${pillar.icon} text-8xl`}></i>
              </div>
              <div className={`w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-8 shadow-xl group-hover:border-brandBlue group-hover:text-brandBlue transition-all`}>
                <i className={`fas ${pillar.icon} text-xl`}></i>
              </div>
              <h3 className="text-xs font-bold text-exodus uppercase tracking-[0.2em] mb-3">{pillar.title}</h3>
              <h4 className="text-2xl font-bold mb-6 font-serif">{pillar.subtitle}</h4>
              <p className="text-slate-400 leading-relaxed font-light">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pillars;
