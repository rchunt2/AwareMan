import React from 'react'

const About: React.FC = () => (
  <section id="about" className="py-28 bg-white">
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[0.8fr_1.2fr] gap-16 items-start">
      <div className="lg:sticky lg:top-28">
        <div className="rounded-3xl overflow-hidden shadow-2xl">
          <img src="/images/BJ%20headshot.jpg" alt="BJ McKay, leadership consultant, speaker, and facilitator" className="w-full aspect-[4/5] object-cover" />
        </div>
        <p className="mt-6 text-brandBlue text-sm font-bold uppercase tracking-[0.3em]">Catholic husband, father, and leader</p>
      </div>
      <div>
        <p className="text-exodus text-sm font-bold uppercase tracking-[0.35em] mb-5">Biography</p>
        <h2 className="text-4xl md:text-6xl text-arsenal font-bold font-serif mb-8">The work begins with awareness.</h2>
        <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-light">
          <p>BJ McKay is a Catholic husband and father, leadership consultant, and business owner whose life&rsquo;s work is helping leaders and teams become more self-aware to fully live out their vocations.</p>
          <p>He has been blessed to develop NCAA athletes as a track coach, Fortune 500 leaders as a consultant, and found and grow his own fitness business over his 17-year career since graduating from Ball State University. BJ is sought after to speak on the power of awareness and detachment, confidence in influencing and negotiation, masculinity in living out the Catholic faith, and leadership and culture.</p>
          <p>What matters most to BJ is the daily routine that drives the most meaningful results in his life. First among these is praying the Divine Office every day since his college years and sharing with his wife a devotion to the Blessed Mother through the rosary. He operates from a rhythm that anchors his family, work, and prayer life. This discipline is further sharpened by nine years of leadership and brotherhood in his EXODUS 90 fraternity.</p>
          <p>Across all his work, BJ seeks to help his clients and audiences become self-aware, name their true identity, detach from all that draws them away from Christ, and activate self-confidence to realize lasting change in every aspect of their lives.</p>
          <p>He describes his wife, Erica, and their six children&mdash;Adrienne, Julian, Isabelle, Lucy, Ambrose, and Ruthie&mdash;as his primary vocation and the best learning lab for becoming the man God meant him to be: a Christian, a man for others.</p>
        </div>
      </div>
    </div>
  </section>
)

export default About
