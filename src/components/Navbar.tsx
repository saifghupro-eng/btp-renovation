'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#about',    label: 'À propos' },
  { href: '#temoignages', label: 'Témoignages' },
  { href: '#contact',  label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm border-b border-charcoal-100 py-4' : 'py-7'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-gold-400 flex items-center justify-center">
            <span className="text-white text-xs font-display font-semibold tracking-widest">B</span>
          </div>
          <div>
            <p className="text-charcoal-800 font-display text-lg leading-none tracking-wide">
              Bâtisseur <span className="text-gold-400">&</span> Co
            </p>
            <p className="text-charcoal-400 text-[9px] tracking-[0.25em] uppercase font-sans">
              Rénovation · Prestige
            </p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-charcoal-600 text-sm tracking-wide hover:text-gold-500 transition-colors duration-200 relative group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a href="#contact" className="btn-gold text-xs ml-2">
            Demander un devis
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-charcoal-800"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        } bg-white border-t border-charcoal-100`}
      >
        <nav className="flex flex-col px-6 py-4 gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-charcoal-700 text-sm tracking-wide py-1 border-b border-charcoal-100"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn-gold text-xs text-center mt-2" onClick={() => setMenuOpen(false)}>
            Demander un devis
          </a>
        </nav>
      </div>
    </header>
  )
}
