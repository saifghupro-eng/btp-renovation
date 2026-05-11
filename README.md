# Bâtisseur & Co — Site Web BTP Rénovation

Site Next.js 14 moderne, style blanc/gris/or, pour une entreprise de rénovation intérieure professionnelle.

---

## 🚀 Étapes de mise en ligne

### 1. Ouvrir le projet dans VS Code
Ouvrez le dossier `btp-reno` dans Visual Studio Code.

### 2. Installer les dépendances
Dans le terminal intégré (Ctrl+ù ou Terminal > Nouveau terminal) :
```bash
npm install
```

### 3. Lancer en local
```bash
npm run dev
```
Ouvrir [http://localhost:3000](http://localhost:3000) — le site est visible en temps réel.

### 4. Personnaliser le contenu
Avant de publier, modifiez les informations dans les fichiers :
- `src/sections/Hero.tsx` → Titre, slogan, statistiques
- `src/sections/Services.tsx` → Vos 4 services
- `src/sections/About.tsx` → Votre histoire, votre nom
- `src/sections/Testimonials.tsx` → Avis de vos vrais clients
- `src/sections/Contact.tsx` → Téléphone, email, zone géographique
- `src/components/Navbar.tsx` → Nom de l'entreprise
- `src/app/layout.tsx` → Titre SEO et description

### 5. Créer un dépôt GitHub
```bash
git init
git add .
git commit -m "Initial commit - Site BTP Bâtisseur & Co"
```
Sur [github.com](https://github.com), créez un nouveau dépôt, puis :
```bash
git remote add origin https://github.com/VOTRE-USERNAME/btp-renovation.git
git push -u origin main
```

### 6. Déployer sur Vercel
1. Allez sur [vercel.com](https://vercel.com) et connectez-vous
2. Cliquez **"Add New Project"**
3. Importez votre dépôt GitHub
4. Vercel détecte automatiquement Next.js → cliquez **Deploy**
5. Votre site est en ligne en 2 minutes sur `votre-projet.vercel.app`

### 7. Nom de domaine personnalisé (optionnel)
Dans Vercel → Settings → Domains, ajoutez votre domaine (ex: `batisseur-co.fr`).

---

## 🎨 Structure du projet
```
btp-reno/
├── src/
│   ├── app/
│   │   ├── globals.css     ← Styles globaux, polices, animations
│   │   ├── layout.tsx      ← SEO, métadonnées
│   │   └── page.tsx        ← Assemblage des sections
│   ├── components/
│   │   ├── Navbar.tsx      ← Navigation fixe avec menu mobile
│   │   └── Footer.tsx      ← Pied de page avec certifications
│   └── sections/
│       ├── Hero.tsx        ← Section d'accueil plein écran
│       ├── Services.tsx    ← 4 services en grille
│       ├── About.tsx       ← À propos avec photo
│       ├── Testimonials.tsx ← 3 témoignages clients
│       └── Contact.tsx     ← Formulaire de contact
├── package.json
├── tailwind.config.js
└── vercel.json
```

## 📧 Connecter le formulaire (optionnel)
Pour recevoir vraiment les emails du formulaire, vous pouvez intégrer :
- **Resend** (service email) — gratuit jusqu'à 100 emails/jour
- **Formspree** — solution no-code simple
- **Supabase** — si vous voulez stocker les demandes en base de données

---

## 🎨 Personnalisation rapide
- **Couleurs** : modifiez `tailwind.config.js` → clés `gold` et `charcoal`
- **Polices** : changez dans `globals.css` l'import Google Fonts
- **Photos** : remplacez les URLs Unsplash par vos vraies photos de chantier
- **Nom entreprise** : cherchez "Bâtisseur & Co" dans tous les fichiers et remplacez
