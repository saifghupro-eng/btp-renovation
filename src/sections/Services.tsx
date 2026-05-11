import { PencilRuler, Hammer, Users, ShieldCheck, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: PencilRuler,
    number: '01',
    title: 'Conception & Design',
    description:
      'Plans détaillés, sélection de matériaux, rendu 3D et suivi de chantier. Nous donnons vie à vos idées avec précision et esthétique.',
    tags: ['Plans 2D / 3D', 'Matériaux', 'Suivi chantier'],
  },
  {
    icon: Hammer,
    number: '02',
    title: 'Rénovation Intérieure',
    description:
      'Sols, cloisons, plafonds, peinture, cuisine, salle de bain — chaque pièce traitée avec le même niveau d\'exigence artisanale.',
    tags: ['Cuisine & SDB', 'Sols & Revêtements', 'Électricité & Plomberie'],
  },
  {
    icon: Users,
    number: '03',
    title: 'Accompagnement Complet',
    description:
      'De la première visite à la remise des clés, un interlocuteur unique coordonne chaque corps de métier pour votre tranquillité.',
    tags: ['Coordination', 'Suivi budgétaire', 'Garanties'],
  },
  {
    icon: ShieldCheck,
    number: '04',
    title: 'Gestion Post-Sinistre',
    description:
      'Dégâts des eaux, incendies, accidents : nous gérons l\'expertise, les travaux de remise en état et les démarches assurance.',
    tags: ['Expertise assurance', 'Remise en état', 'Urgence 48h'],
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-white py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="section-label block mb-4">Ce que nous faisons</span>
            <h2
              className="heading-display text-charcoal-800 leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 300 }}
              data-animate
            >
              Nos expertises
              <br />
              <span className="italic text-gold-400">au service de vos projets</span>
            </h2>
          </div>
          <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent via-gold-200 to-transparent" />
          <p className="text-charcoal-400 text-sm leading-relaxed max-w-xs" data-animate data-delay="2">
            Quatre domaines d'intervention, une seule philosophie : l'excellence à chaque étape de votre projet.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-charcoal-100">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <div
                key={s.number}
                className="bg-white p-10 group hover:bg-charcoal-50 transition-colors duration-300 relative"
                data-animate
                data-delay={String(i + 1)}
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 bg-gold-50 flex items-center justify-center group-hover:bg-gold-400 transition-colors duration-300">
                    <Icon
                      size={20}
                      className="text-gold-500 group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <span
                    className="font-display text-charcoal-100 group-hover:text-gold-100 transition-colors duration-300"
                    style={{ fontSize: '3rem', fontWeight: 300, lineHeight: 1 }}
                  >
                    {s.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-display text-charcoal-800 mb-3" style={{ fontSize: '1.4rem', fontWeight: 400 }}>
                  {s.title}
                </h3>
                <p className="text-charcoal-400 text-sm leading-relaxed mb-6">{s.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 border border-charcoal-100 text-charcoal-400 tracking-wide"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href="#contact"
                  className="flex items-center gap-2 text-gold-500 text-xs tracking-widest uppercase font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  En savoir plus <ArrowRight size={14} />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
