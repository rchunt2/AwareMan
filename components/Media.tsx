
import React from 'react';

const Media: React.FC = () => {
  const appearances = [
    { 
      title: "Culture Starts Here", 
      host: "Heather Haas", 
      type: "Podcast",
      link: "https://www.youtube.com/playlist?list=PLzwUtG1C157MvgQ4cZKXveQxbXXyVenU0"
    },
    { 
      title: "The Bear Woznick Adventure", 
      host: "EWTN", 
      type: "Radio/TV",
      link: "https://www.youtube.com/watch?v=_ULQEyQA2mU"
    },
    { 
      title: "Leadership Talks", 
      host: "YouTube", 
      type: "Self-Hosted",
      link: "https://www.youtube.com/channel/UCPj9BO0RmuK_C5GyIVi_htA"
    }
  ];

  return (
    <section className="py-24 bg-slate-900 border-y border-white/5 relative overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0 opacity-10">
        <img src="/images/BJ%20cool%20podcast%20headshot.jpg" alt="BJ speaking on a podcast" className="w-full h-full object-cover grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-16 uppercase tracking-widest text-white/30">Featured Media</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {appearances.map((media, i) => (
            <a 
              key={i} 
              href={media.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/[0.03] backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-brandBlue/30 transition-all flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 bg-brandBlue/10 text-brandBlue rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <i className={`fas ${media.type === 'Podcast' ? 'fa-microphone' : media.type === 'Radio/TV' ? 'fa-broadcast-tower' : 'fa-video'}`}></i>
              </div>
              <span className="text-xs font-bold text-brandBlue uppercase tracking-widest mb-2">{media.type}</span>
              <h3 className="text-xl font-bold text-white mb-1 font-serif">{media.title}</h3>
              <p className="text-slate-500">with {media.host}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Media;
