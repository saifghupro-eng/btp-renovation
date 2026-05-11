import { Star, Quote } from 'lucide-react'

const temoignages = [
  {
    nom: 'Sophie M.',
    ville: 'Paris 16ème',
    note: 5,
    projet: 'Rénovation complète appartement 90m²',
    texte:
      'Une équipe professionnelle du début à la fin. Le respect des délais et du budget m\'a vraiment impressionné. Le résultat est au-delà de mes espérances.',
  },
  {
    nom: 'Laurent & Céline D.',
    ville: 'Neuilly-sur-Seine',
    note: 5,
    projet: 'Conception et rénovation maison',
    texte:
      'Bâtisseur & Co a transformé notre maison avec un goût impeccable. Le suivi de chantier était irréprochable, toujours disponibles pour répondre à nos questions.',
  },
  {
    nom: 'Marc T.',
    ville: 'Boulogne-Billancourt',
    note: 5,
    projet: 'Post-sinistre dégât des eaux',
    texte:
      'Suite à un sinistre, ils ont géré l\'ensemble des démarches avec notre assurance et réalisé les travaux en un temps record. Efficacité et professionnalisme total.',
  },
]

export default function Testimonials() {
  return (
    <section id="temoignages" className="bg-white py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label block mb-4">Ce que disent nos clients</span>
          <h2
            className="heading-display text-charcoal-800"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300 }}
            data-animate
          >
            La confiance,{' '}
            <span className="italic text-gold-400">notre meilleure récompense</span>
          </h2>
          <div className="w-12 h-px bg-gold-400 mx-auto mt-6" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {temoignages.map((t, i) => (
            <div
              key={t.nom}
              className="group relative bg-charcoal-50 p-8 hover:bg-charcoal-800 transition-all duration-500"
              data-animate
              data-delay={String(i + 1)}
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="text-gold-200 group-hover:text-gold-400 mb-6 transition-colors duration-300"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array(t.note).fill(0).map((_, j) => (
                  <Star key={j} size={12} className="text-gold-400 fill-gold-400" />
                ))}
              </div>

              {/* Project tag */}
              <p className="text-gold-500 text-xs tracking-wide uppercase mb-3 group-hover:text-gold-300 transition-colors">
                {t.projet}
              </p>

              {/* Text */}
              <p className="text-charcoal-500 text-sm leading-relaxed mb-6 group-hover:text-charcoal-300 transition-colors duration-300 italic">
                « {t.texte} »
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-6 border-t border-charcoal-100 group-hover:border-charcoal-600 transition-colors">
                <div
                  className="w-9 h-9 bg-gold-400 flex items-center justify-center text-white text-sm font-medium"
                >
                  {t.nom.charAt(0)}
                </div>
                <div>
                  <p className="text-charcoal-700 text-sm font-medium group-hover:text-white transition-colors">{t.nom}</p>
                  <p className="text-charcoal-400 text-xs group-hover:text-charcoal-400 transition-colors">{t.ville}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google rating */}
        <div className="text-center mt-12" data-animate>
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-charcoal-50 border border-charcoal-100">
            <div className="flex gap-0.5">
              {Array(5).fill(0).map((_, i) => (
                <Star key={i} size={14} className="text-gold-400 fill-gold-400" />
              ))}
            </div>
            <span className="text-charcoal-600 text-sm">
              <strong className="text-charcoal-800">4.9/5</strong> · 87 avis Google vérifiés
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
