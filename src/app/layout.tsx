import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bâtisseur & Co — Rénovation Intérieure de Prestige',
  description: 'Expert en rénovation intérieure, conception, accompagnement personnalisé et post-sinistre. Transformons vos espaces avec exigence et savoir-faire.',
  keywords: 'rénovation intérieure, travaux BTP, post-sinistre, conception intérieure, accompagnement travaux, artisan professionnel',
  openGraph: {
    title: 'Bâtisseur & Co — Rénovation Intérieure de Prestige',
    description: 'Expert en rénovation intérieure, conception, accompagnement personnalisé et post-sinistre.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
