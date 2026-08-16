import React from 'react'

const SiteFooter: React.FC = () => (
  <footer className="bg-arsenal border-t border-white/5 py-24 text-center">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-white font-serif text-4xl mb-6 tracking-tighter">
        BJ <span className="text-exodus">MCKAY</span>
      </div>
      <p className="text-slate-500 text-sm max-w-md mx-auto mb-12 font-light italic leading-relaxed">
        “Integrated leadership is the path to serenity. It is the training ground for virtue and the arena for sacrificial love.”
      </p>
      <div className="flex justify-center gap-8 text-slate-600 mb-12">
        <a href="https://www.youtube.com/@thearsenalfitness" target="_blank" rel="noopener noreferrer" className="hover:text-brandBlue transition-all hover:scale-125" title="YouTube" aria-label="YouTube">
          <i className="fab fa-youtube text-2xl" />
        </a>
        <a href="https://instagram.com/bjmckay21" target="_blank" rel="noopener noreferrer" className="hover:text-brandBlue transition-all hover:scale-125" title="Instagram" aria-label="Instagram">
          <i className="fab fa-instagram text-2xl" />
        </a>
        <a href="https://www.facebook.com/bjmckay" target="_blank" rel="noopener noreferrer" className="hover:text-brandBlue transition-all hover:scale-125" title="Facebook" aria-label="Facebook">
          <i className="fab fa-facebook-f text-2xl" />
        </a>
      </div>
      <div className="w-20 h-px bg-white/5 mx-auto mb-8" />
      <div className="text-slate-600 text-[10px] uppercase tracking-[0.4em] font-bold">
        &copy; {new Date().getFullYear()} BJ McKay | Fully Integrated Leadership
      </div>
      <div className="mt-4 text-[10px] text-slate-700 font-light">Ad Majorem Dei Gloriam</div>
    </div>
  </footer>
)

export default SiteFooter
