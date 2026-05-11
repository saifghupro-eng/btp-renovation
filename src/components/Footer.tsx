export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-charcoal-900 border-t border-charcoal-800 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-gold-400 flex items-center justify-center">
              <span className="text-white text-xs font-display font-semibold">B</span>
            </div>
            <div>
              <p className="text-white font-display text-base leading-none">
                Bâtisseur <span className="text-gold-400">&</span> Co
              </p>
              <p className="text-charcoal-400 text-[9px] tracking-[0.2em] uppercase">
                Rénovation · Prestige
              </p>
            </div>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6">
            {['Services', 'À propos', 'Témoignages', 'Contact'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace('à propos', 'about').replace('témoignages', 'temoignages')}`}
                className="text-charcoal-400 text-xs tracking-wide hover:text-gold-400 transition-colors"
              >
                {l}
              </a>
            ))}
          </nav>

          {/* Legal */}
          <p className="text-charcoal-500 text-xs">
            © {year} Bâtisseur & Co · Tous droits réservés
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-charcoal-800 flex flex-wrap justify-center gap-6">
          {['RGE Certifié', 'Garantie Décennale', 'Assurance RC Pro', 'Artisan Qualibat'].map((badge) => (
            <span key={badge} className="text-charcoal-500 text-xs tracking-widest uppercase">
              · {badge}
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}
