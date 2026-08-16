import React from 'react'

const services = [
  {
    title: 'Speak at Your Event',
    value: 'Give your audience a memorable framework for awareness, confidence, detachment, and mission-aligned leadership.',
    formats: 'Keynotes · Conferences · Retreats · Panels',
    icon: 'fa-microphone-lines',
    link: '#speaking',
  },
  {
    title: 'Grow as a Leader',
    value: 'Name the drives shaping your leadership, strengthen your confidence, and make clearer decisions in service of your vocation.',
    formats: 'Podcast conversations · 1:1 coaching',
    icon: 'fa-compass',
    link: '#contact',
  },
  {
    title: 'Develop Leaders & Teams',
    value: 'Equip your people with shared language, practical insight, and commitments that translate into stronger team results.',
    formats: 'Half-day · Full-day facilitated sessions',
    icon: 'fa-people-group',
    link: '#speaking',
  },
  {
    title: 'Reinvigorate Your Culture',
    value: 'Move mission, vision, and values off the wall and into the daily behaviors that define how your apostolate operates.',
    formats: 'Culture activation · Leadership alignment',
    icon: 'fa-seedling',
    link: '#process',
  },
]

const Pillars: React.FC = () => (
  <section id="work-with-bj" className="py-28 bg-arsenal text-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="max-w-3xl mb-16">
        <p className="text-exodus text-sm font-bold uppercase tracking-[0.35em] mb-5">Ways to work with BJ</p>
        <h2 className="text-4xl md:text-6xl font-bold mb-6 font-serif">Start with the outcome you need.</h2>
        <p className="text-slate-400 text-lg leading-relaxed">Whether the need is one meaningful moment or sustained team development, every engagement is built to create clarity, ownership, and action.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {services.map((service) => (
          <article key={service.title} className="p-9 md:p-11 rounded-3xl border border-white/5 hover:border-brandBlue/40 transition-all bg-white/[0.025] flex gap-6">
            <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-brandBlue flex-shrink-0">
              <i className={`fas ${service.icon} text-xl`} />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 font-serif">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed mb-5">{service.value}</p>
              <p className="text-xs text-exodus font-bold uppercase tracking-[0.16em] mb-5">{service.formats}</p>
              <a href={service.link} className="text-sm font-bold text-white hover:text-brandBlue">Explore this option →</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Pillars
