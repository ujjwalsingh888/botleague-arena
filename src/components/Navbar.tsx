import { useState, useEffect } from 'react'
import { navLinks } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const headerClass = scrolled
    ? 'fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-[#0a0a0c]/95 backdrop-blur border-b border-[#2a2a30]'
    : 'fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-transparent'

  return (
    <header className={headerClass}>
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        <img src="/images/botleague-logo.png" alt="BotLeague" className="h-11 w-auto" />

        <div className="hidden md:flex items-center gap-12 flex-1 justify-center">
          {navLinks.map((link) => (
            <a key={link} href={'#' + link.toLowerCase()} className="font-tech font-medium text-lg text-white hover:text-[#ff4c4c] transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button className="font-tech font-semibold text-sm text-white border border-white rounded-lg px-6 py-2.5 hover:bg-white/10 transition-colors" style={{ boxShadow: '0 4px 4px rgba(0,0,0,0.25)' }}>
            LOGIN
          </button>
          <button className="font-tech font-semibold text-white bg-[#ff3b30] rounded-lg px-6 py-2.5 hover:bg-[#c41e1e] transition-colors" style={{ fontSize: '18px', fontWeight: 600 }}>
            REGISTER NOW
          </button>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-white font-tech font-semibold border border-[#2a2a30] px-3 py-1.5 text-sm" aria-label="Toggle menu">
          {open ? 'CLOSE' : 'MENU'}
        </button>
      </nav>

      {open ? (
        <div className="md:hidden bg-[#0a0a0c] border-t border-[#2a2a30] px-5 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a key={link} href={'#' + link.toLowerCase()} onClick={() => setOpen(false)} className="font-tech font-semibold text-[#9a9aa2] hover:text-white">
              {link}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  )
}