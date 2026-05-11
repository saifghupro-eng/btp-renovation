import { CheckCircle } from 'lucide-react'

const valeurs = [
  'Écoute et respect de votre budget',
  'Artisans certifiés et assurés RGE',
  'Garantie décennale sur tous les travaux',
  'Transparence totale sur les devis',
  'Délais maîtrisés et respectés',
  'Service après-chantier disponible',
]

export default function About() {
  return (
    <section id="about" className="bg-charcoal-50 py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image side */}
          <div className="relative" data-animate>
            {/* Main image */}
            <div className="relative overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop&q=70"
                alt="Chantier de rénovation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-charcoal-900/10" />
            </div>

            {/* Gold corner accent */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-gold-400" />
            <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-gold-400" />

            {/* Badge */}
            <div className="absolute bottom-8 -right-6 bg-white p-6 shadow-lg max-w-[180px]">
              <p className="font-display text-4xl text-gold-400 font-light leading-none mb-1">15</p>
              <p className="text-charcoal-800 text-xs font-medium tracking-wide">ans d'excellence</p>
              <p className="text-charcoal-400 text-xs mt-1">en rénovation intérieure</p>
            </div>
          </div>

          {/* Text side */}
          <div>
            <span className="section-label block mb-4" data-animate>Notre histoire</span>
            <h2
              className="heading-display text-charcoal-800 mb-6 leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 300 }}
              data-animate
              data-delay="1"
            >
              Une équipe passionnée,{' '}
              <span className="italic text-gold-400">un savoir-faire reconnu</span>
            </h2>

            <div className="w-12 h-px bg-gold-400 mb-6" />

            <p className="text-charcoal-500 text-sm leading-relaxed mb-4" data-animate data-delay="2">
              Fondée en 2008, Bâtisseur & Co s'est imposée comme une référence dans la rénovation intérieure haut de gamme en Île-de-France. Notre équipe d'artisans qualifiés intervient sur tous types de projets, des appartements haussmanniens aux maisons contemporaines.
            </p>
            <p className="text-charcoal-500 text-sm leading-relaxed mb-8" data-animate data-delay="3">
              Nous croyons que chaque espace mérite une attention particulière. C'est pourquoi nous vous accompagnons à chaque étape : de la conception à la remise des clés, avec un suivi rigoureux et une communication transparente.
            </p>

            {/* Values list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-animate data-delay="4">
              {valeurs.map((v) => (
                <div key={v} className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-gold-400 mt-0.5 flex-shrink-0" />
                  <span className="text-charcoal-600 text-sm">{v}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-10 border-t border-charcoal-100 flex items-center gap-8" data-animate data-delay="5">
              <div>
                <p className="font-display text-3xl text-charcoal-800 font-light">Jean-Marc</p>
                <p className="text-charcoal-400 text-xs tracking-widest uppercase mt-1">Fondateur & Directeur</p>
              </div>
              <div className="flex-1 h-px bg-charcoal-100" />
              <a href="#contact" className="btn-gold text-xs">
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
