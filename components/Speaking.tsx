import React from 'react'

const formats = [
  { title: 'Keynote', length: '45–75 minutes', body: 'A focused message that gives your audience a memorable framework, shared language, and a clear next action.' },
  { title: 'Talk or Breakout', length: '60–90 minutes', body: 'An interactive conference, retreat, or team session tailored to the leadership challenge your people are facing.' },
  { title: 'Half-Day Session', length: '3–4 hours', body: 'Facilitated work that moves a leadership team from insight to alignment and practical commitments.' },
  { title: 'Full-Day Leadership Lab', length: '6–8 hours', body: 'A deeper culture and leadership engagement built to uncover friction, activate the mission, and drive results.' },
]

const Speaking: React.FC = () => (
  <section id="speaking" className="py-28 bg-arsenal text-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="max-w-3xl mb-14">
        <p className="text-brandBlue text-sm font-bold uppercase tracking-[0.35em] mb-5">Engagement formats</p>
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Choose the depth your moment requires.</h2>
        <p className="text-xl text-slate-300 font-light leading-relaxed">Every engagement is shaped around the audience, the outcome, and what needs to happen after the room clears.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {formats.map((format) => (
          <article key={format.title} className="p-8 md:p-10 rounded-2xl border border-white/10 bg-white/[0.04]">
            <p className="text-brandBlue text-xs font-bold uppercase tracking-[0.25em] mb-3">{format.length}</p>
            <h3 className="text-3xl font-serif font-bold mb-4">{format.title}</h3>
            <p className="text-slate-300 leading-relaxed">{format.body}</p>
          </article>
        ))}
      </div>
      <a href="#inventory" className="inline-flex mt-10 bg-exodus hover:bg-white hover:text-arsenal text-white px-8 py-4 rounded-full font-bold transition-all">Find the Right Format</a>
    </div>
  </section>
)

export default Speaking
