import { ArrowRight, Award, Clock, Shield } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-charcoal-900">

      {/* Background texture overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&auto=format&fit=crop&q=60")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900 via-charcoal-900/90 to-charcoal-900/40" />

      {/* Gold vertical line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-400 to-transparent opacity-60" />

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-2xl">

          {/* Label */}
          <div className="flex items-center gap-4 mb-8 animate-fade-in">
            <span className="gold-line w-12" style={{ display: 'inline-block', height: '1px', background: 'linear-gradient(90deg, #D4A843, #EED28A)', transformOrigin: 'left' }} />
            <span className="section-label text-gold-200" style={{ color: '#EED28A', letterSpacing: '0.2em', fontSize: '0.7rem', textTransform: 'uppercase' }}>
              Artisan d'exception depuis 2008
            </span>
          </div>

          {/* Heading */}
          <h1 className="heading-display text-white mb-6 leading-none" style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: 300 }}>
            Vos espaces,{' '}
            <span className="italic" style={{ color: '#D4A843' }}>sublimés</span>
            <br />avec expertise
          </h1>

          {/* Separator */}
          <div className="w-16 h-px bg-gold-400 mb-6 animate-line-grow" />

          {/* Description */}
          <p className="text-charcoal-200 text-base leading-relaxed mb-10 font-light max-w-lg" style={{ color: '#D1CFCC' }}>
            Rénovation intérieure, conception sur-mesure, accompagnement complet 
            et gestion post-sinistre. Nous transformons chaque projet en une 
            réalisation d'exception.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <a href="#contact" className="btn-gold">
              Demander un devis gratuit
              <ArrowRight size={16} />
            </a>
            <a href="#services" className="btn-outline" style={{ borderColor: 'rgba(212,168,67,0.5)', color: '#EED28A' }}>
              Découvrir nos services
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
            {[
              { icon: Award,  value: '15+', label: 'Années d\'expérience' },
              { icon: Clock,  value: '500+', label: 'Projets réalisés' },
              { icon: Shield, value: '100%', label: 'Satisfaction client' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <Icon size={18} className="text-gold-400 mx-auto mb-2" style={{ color: '#D4A843' }} />
                <p className="text-white font-display text-2xl font-light leading-none mb-1">{value}</p>
                <p className="text-charcoal-400 text-xs tracking-wide" style={{ color: '#888780', fontSize: '0.7rem' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1s' }}>
        <span className="text-charcoal-400 text-xs tracking-widest uppercase" style={{ color: '#888780', fontSize: '0.6rem' }}>Défiler</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold-400 to-transparent" />
      </div>
    </section>
  )
}
