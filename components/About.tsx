
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-20 items-center">
        <div className="lg:w-1/2 relative">
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-slate-50 rounded-full z-0"></div>
          <div className="border-[12px] border-brandBlue absolute -bottom-8 -left-8 w-48 h-48 z-0 opacity-5"></div>
          <img 
            src="images/BJ_headshot.jpg" 
            alt="BJ McKay Portrait" 
            className="rounded-2xl shadow-2xl relative z-10 w-full object-cover aspect-[4/5] transition-all duration-700"
          />
          <div className="absolute -bottom-8 -right-8 bg-arsenal text-white p-10 rounded-2xl z-20 shadow-2xl max-w-xs border-b-4 border-exodus">
            <div className="text-2xl font-serif italic mb-2">"Jesus is the anchor of the rhythm."</div>
            <div className="text-[10px] uppercase tracking-widest font-bold text-slate-100/50 italic">BJ MCKAY</div>
          </div>
        </div>
        <div className="lg:w-1/2">
          <h2 className="text-exodus text-sm font-bold uppercase tracking-[0.3em] mb-4">Biography</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight font-serif italic">Husband, Father, <br /><span className="text-brandBlue not-italic font-sans text-4xl uppercase tracking-tighter">Leader</span>, Disciple.</h3>
          <div className="space-y-6 text-slate-600 leading-relaxed text-lg font-light">
            <p>
              BJ McKay is a Catholic husband and father, leadership consultant, and business owner, and whose life’s work is helping people become <span className="text-brandBlue font-semibold italic">fully integrated</span>—mind, body, and soul.
            </p>
            <p>
              Having prayed the <a href="https://divineoffice.org" target="_blank" rel="noopener noreferrer" className="text-brandBlue font-bold hover:underline">Divine Office</a> every day since his college years at Ball State and a shared devotion to the Blessed Mother in the rosary, BJ operates from a rhythm that anchors his family, work, and prayer life. This discipline is further sharpened by 9 years of brotherhood in his <a href="https://exodus90.com" target="_blank" rel="noopener noreferrer" className="text-exodus font-bold hover:underline">EXODUS 90</a> fraternity.
            </p>
            <p>
              Across all his work, BJ seeks to build practical bridges between <span className="text-brandBlue font-semibold italic">Faith, Health, and Leadership</span>—to form men and women who can lead with <span className="text-brandBlue font-semibold">strength, awareness, and holy detachment</span> in a restless world.
            </p>
            <p>
              He describes his wife Erica and his six children—Adrienne, Julian, Isabelle, Lucy, Ambrose, and Ruthie—as “the best leadership lab I’ll ever have,” where theory meets the reality of sacrificial love.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">Where I Train & Consult</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="https://arsenalfitness.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-600 hover:text-brandBlue transition-colors group">
                    <span className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:border-brandBlue transition-colors"><i className="fas fa-dumbbell text-[10px]"></i></span>
                    <span>Arsenal Fitness</span>
                  </a>
                </li>
                <li>
                  <a href="https://advisa.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-600 hover:text-brandBlue transition-colors group">
                    <span className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:border-brandBlue transition-colors"><i className="fas fa-briefcase text-[10px]"></i></span>
                    <span>ADVISA Consulting</span>
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">Where I Give & Pray</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="https://exodus90.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-600 hover:text-brandBlue transition-colors group">
                    <span className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:border-brandBlue transition-colors"><i className="fas fa-users text-[10px]"></i></span>
                    <span>Exodus 90 (Fraternity & Prayer)</span>
                  </a>
                </li>
                <li>
                  <a href="https://olph-orphanagefoundation.org/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-600 hover:text-brandBlue transition-colors group">
                    <span className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:border-brandBlue transition-colors"><i className="fas fa-hand-holding-heart text-[10px]"></i></span>
                    <span>OLPH Orphanage Foundation</span>
                  </a>
                </li>
                <li>
                  <a href="https://divineoffice.org" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-600 hover:text-brandBlue transition-colors group">
                    <span className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:border-brandBlue transition-colors"><i className="fas fa-book-open text-[10px]"></i></span>
                    <span>Divine Office</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.focus.org" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-600 hover:text-brandBlue transition-colors group">
                    <span className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:border-brandBlue transition-colors"><i className="fas fa-graduation-cap text-[10px]"></i></span>
                    <span>FOCUS (Campus Ministry)</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-6">Connect with BJ</h4>
            <div className="flex flex-wrap gap-4">
              <a href="https://linkedin.com/in/bjmckay" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brandBlue hover:border-brandBlue transition-all shadow-sm" title="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://www.youtube.com/@thearsenalfitness" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brandBlue hover:border-brandBlue transition-all shadow-sm" title="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="https://instagram.com/bjmckay21" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brandBlue hover:border-brandBlue transition-all shadow-sm" title="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.facebook.com/bjmckay" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brandBlue hover:border-brandBlue transition-all shadow-sm" title="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
