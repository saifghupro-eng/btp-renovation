'use client'

import { useState } from 'react'
import { Send, Phone, Mail, MapPin, CheckCircle } from 'lucide-react'

const typesTravaux = [
  'Rénovation complète',
  'Rénovation partielle',
  'Conception & Design',
  'Post-sinistre',
  'Autre',
]

export default function Contact() {
  const [form, setForm] = useState({
    nom: '', email: '', telephone: '', typesTravaux: '', message: '',
  })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSent(true)
  }

  return (
    <section id="contact" className="bg-charcoal-800 py-24 md:py-32 relative overflow-hidden">

      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 border border-gold-400/10 rotate-45 translate-x-32 -translate-y-32" />
      <div className="absolute bottom-0 left-0 w-48 h-48 border border-gold-400/10 rotate-45 -translate-x-24 translate-y-24" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Left info */}
          <div>
            <span className="section-label block mb-4" style={{ color: '#EED28A' }}>Travaillons ensemble</span>
            <h2
              className="heading-display text-white mb-6 leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300 }}
              data-animate
            >
              Votre projet mérite{' '}
              <span className="italic text-gold-400">une consultation gratuite</span>
            </h2>
            <div className="w-12 h-px bg-gold-400 mb-8" />
            <p className="text-charcoal-300 text-sm leading-relaxed mb-10">
              Décrivez-nous votre projet et nous vous recontacterons sous 24h pour organiser une visite et vous remettre un devis détaillé, sans engagement.
            </p>

            <div className="space-y-5">
              {[
                { icon: Phone, label: 'Téléphone', value: '01 23 45 67 89' },
                { icon: Mail,  label: 'Email',     value: 'contact@batisseur-co.fr' },
                { icon: MapPin, label: 'Zone',     value: 'Île-de-France & Grand Paris' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gold-400/10 border border-gold-400/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-charcoal-400 text-xs tracking-wide uppercase">{label}</p>
                    <p className="text-white text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div className="bg-white p-8 md:p-10" data-animate>
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <CheckCircle size={48} className="text-gold-400 mb-4" />
                <h3 className="font-display text-charcoal-800 text-2xl mb-3 font-light">Message envoyé !</h3>
                <p className="text-charcoal-400 text-sm">
                  Merci pour votre confiance. Nous vous recontacterons dans les 24h.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display text-charcoal-800 text-xl mb-6 font-light">
                  Demande de devis gratuit
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-charcoal-500 text-xs tracking-wide uppercase mb-2">Nom complet *</label>
                    <input
                      type="text"
                      name="nom"
                      value={form.nom}
                      onChange={handleChange}
                      required
                      placeholder="Jean Dupont"
                      className="w-full border border-charcoal-100 px-4 py-3 text-sm text-charcoal-800 placeholder:text-charcoal-300 focus:outline-none focus:border-gold-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal-500 text-xs tracking-wide uppercase mb-2">Téléphone</label>
                    <input
                      type="tel"
                      name="telephone"
                      value={form.telephone}
                      onChange={handleChange}
                      placeholder="06 00 00 00 00"
                      className="w-full border border-charcoal-100 px-4 py-3 text-sm text-charcoal-800 placeholder:text-charcoal-300 focus:outline-none focus:border-gold-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-charcoal-500 text-xs tracking-wide uppercase mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.fr"
                    className="w-full border border-charcoal-100 px-4 py-3 text-sm text-charcoal-800 placeholder:text-charcoal-300 focus:outline-none focus:border-gold-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-charcoal-500 text-xs tracking-wide uppercase mb-2">Type de travaux</label>
                  <select
                    name="typesTravaux"
                    value={form.typesTravaux}
                    onChange={handleChange}
                    className="w-full border border-charcoal-100 px-4 py-3 text-sm text-charcoal-800 focus:outline-none focus:border-gold-400 transition-colors bg-white appearance-none"
                  >
                    <option value="">Sélectionner...</option>
                    {typesTravaux.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-charcoal-500 text-xs tracking-wide uppercase mb-2">Votre projet *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Décrivez votre projet, la surface approximative, vos souhaits..."
                    className="w-full border border-charcoal-100 px-4 py-3 text-sm text-charcoal-800 placeholder:text-charcoal-300 focus:outline-none focus:border-gold-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold w-full justify-center"
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                      </svg>
                      Envoi en cours…
                    </span>
                  ) : (
                    <>Envoyer ma demande <Send size={14} /></>
                  )}
                </button>

                <p className="text-charcoal-300 text-xs text-center">
                  Réponse garantie sous 24h · Devis 100% gratuit et sans engagement
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
