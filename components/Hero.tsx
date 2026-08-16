import React from 'react'

const Hero: React.FC = () => (
  <section className="relative min-h-screen flex items-center hero-gradient text-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 w-full pt-28 pb-20">
      <div className="max-w-5xl">
        <p className="text-exodus uppercase tracking-[0.22em] font-bold mb-6 text-xs md:text-sm max-w-4xl leading-relaxed">
          Creating self-aware leaders, aware teams, and moments that activate the mission, vision, and values of your apostolate.
        </p>
        <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-[1.05] max-w-5xl">
          Activate the leaders and culture <span className="italic font-serif text-slate-100">your mission requires.</span>
        </h1>
        <p className="text-lg md:text-2xl text-slate-300 mb-10 leading-relaxed max-w-3xl font-light">
          BJ McKay speaks, coaches, and facilitates leadership teams to turn awareness into aligned action—and lasting results.
        </p>
        <div className="flex flex-col sm:flex-row gap-5">
          <a href="#work-with-bj" className="bg-exodus hover:bg-[#d14d24] text-white px-10 py-4 rounded-full font-bold text-center transition-all shadow-lg shadow-exodus/20">
            See How BJ Can Help
          </a>
          <a href="#contact" className="bg-white/5 hover:bg-white/10 text-white px-10 py-4 rounded-full font-bold text-center backdrop-blur-md border border-white/20 transition-all">
            Request an Engagement
          </a>
        </div>
      </div>
    </div>
    <div className="absolute top-1/2 left-0 w-96 h-96 bg-brandBlue/10 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
  </section>
)

export default Hero
