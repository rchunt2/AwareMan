import React from 'react'

const getYouTubeEmbedUrl = (url: string) => {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/)
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null
}

const Process: React.FC = () => {
  const videoUrl = import.meta.env.VITE_PROCESS_VIDEO_URL
  const youtubeEmbedUrl = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null

  return (
    <section id="process" className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-brandBlue text-sm font-bold uppercase tracking-[0.35em] mb-5">How do we do it?</p>
          <h2 className="text-4xl md:text-6xl text-arsenal font-bold mb-7 font-serif">Activate the ethos—not just the event.</h2>
          <p className="text-xl text-slate-600 font-light leading-relaxed mb-6">A speaker, event, or talk alone rarely creates lasting change. The real work is helping a leadership team recognize what drives its behavior, align around the mission, and activate the culture required to produce results.</p>
          <p className="text-slate-600 leading-relaxed mb-9">BJ creates moments that become a shared language for leaders and teams—then turns that awareness into practical commitments people can carry back into their ministries and daily work.</p>
          <a href="#inventory" className="inline-flex bg-exodus hover:bg-arsenal text-white px-8 py-4 rounded-full font-bold transition-all">Talk Through Your Leadership Need</a>
        </div>
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-arsenal aspect-video">
          {youtubeEmbedUrl ? (
            <iframe src={youtubeEmbedUrl} title="How BJ activates leadership teams" className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          ) : videoUrl ? (
            <video src={videoUrl} controls preload="metadata" className="w-full h-full object-cover" aria-label="How BJ activates leadership teams" />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-10 bg-[linear-gradient(rgba(10,15,29,.75),rgba(10,15,29,.9)),url('/images/ADS%20December%20Sales%20Training_BJ_Advisa6.jpg')] bg-cover bg-center">
              <div className="w-20 h-20 rounded-full border border-white/30 bg-white/10 flex items-center justify-center text-white text-2xl mb-6"><i className="fas fa-play ml-1" aria-hidden="true" /></div>
              <p className="text-white text-2xl font-serif mb-2">How do we do it?</p>
              <p className="text-slate-300 text-sm">Process video coming soon</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Process
