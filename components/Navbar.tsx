import React, { useEffect, useState } from 'react'

const links = [
  ['Work With BJ', '/#work-with-bj'],
  ['How It Works', '/#process'],
  ['Formats', '/#speaking'],
  ['About', '/#about'],
  ['Blog', '/blog'],
]

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled || open ? 'bg-arsenal py-4 shadow-2xl' : 'bg-transparent py-8'}`} aria-label="Primary navigation">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="/" className="text-white font-serif text-3xl tracking-tighter" aria-label="BJ McKay home">BJ <span className="text-exodus">MCKAY</span></a>
        <div className="hidden lg:flex items-center gap-7 text-white text-[11px] font-bold uppercase tracking-[0.17em]">
          {links.map(([label, href]) => <a key={href} href={href} className="hover:text-brandBlue transition-colors">{label}</a>)}
          <a href="/#inventory" className="bg-exodus hover:bg-white hover:text-arsenal px-6 py-2 rounded-full transition-all text-white">Start Here</a>
        </div>
        <button type="button" className="lg:hidden text-white p-2" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen((value) => !value)}>
          <i className={`fas ${open ? 'fa-times' : 'fa-bars'} text-2xl`} aria-hidden="true" />
        </button>
      </div>
      {open && (
        <div id="mobile-navigation" className="lg:hidden px-6 pt-5 pb-3 flex flex-col gap-1 text-white text-sm font-bold uppercase tracking-[0.15em]">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 border-b border-white/10">{label}</a>)}
          <a href="/#inventory" onClick={() => setOpen(false)} className="mt-3 bg-exodus text-center px-6 py-3 rounded-full">Start Here</a>
        </div>
      )}
    </nav>
  )
}

export default Navbar
