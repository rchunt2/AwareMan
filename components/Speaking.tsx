
import React from 'react';
import { TALK_TOPICS } from '../constants';

const Speaking: React.FC = () => {
  return (
    <section id="speaking" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <h2 className="text-brandBlue text-sm font-bold uppercase tracking-[0.3em] mb-4">Engagements</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-arsenal mb-10 font-serif leading-tight">
              Conversations that <br /><span className="italic text-exodus underline underline-offset-8">Change You</span>
            </h3>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-light">
              BJ brings the enthusiasm of the athlete’s arena, the depth of a seasoned leadership consultant, and the deep peace of a life lived by the Catholic cardinal virtues.
            </p>
            
            <div className="relative mb-12 lg:mb-0">
               <img 
                src="images/ADS_December_Sales_Training_BJ_Advisa6.jpg" 
                alt="BJ Speaking on Stage" 
                className="rounded-2xl shadow-2xl w-full aspect-video object-cover"
              />
              <div className="absolute -bottom-4 -right-4 bg-exodus w-24 h-24 rounded-2xl -z-10"></div>
            </div>

            <div className="space-y-8 mt-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-brandBlue flex-shrink-0">
                  <i className="fas fa-quote-left text-sm"></i>
                </div>
                <div>
                  <h4 className="font-bold text-arsenal text-lg">Keynotes & Retreats</h4>
                  <p className="text-slate-500 font-light">Deep-dive sessions for corporate teams and faith-based organizations.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-brandBlue flex-shrink-0">
                  <i className="fas fa-users text-sm"></i>
                </div>
                <div>
                  <h4 className="font-bold text-arsenal text-lg">Consulting & Formation</h4>
                  <p className="text-slate-500 font-light">Long-term development strategies using the ADVISA framework and spiritual discipline.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid gap-6">
            {TALK_TOPICS.map((topic, i) => (
              <div key={i} className="p-10 border-l-[6px] border-slate-100 hover:border-brandBlue bg-slate-50 hover:shadow-xl hover:-translate-y-1 transition-all rounded-r-3xl">
                <h3 className="text-2xl font-bold text-arsenal mb-4 font-serif">{topic.title}</h3>
                <p className="text-slate-600 font-light leading-relaxed">{topic.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Speaking;
