# 🌟 Le Village Numérique Résistant - NIRD Challenge

![NIRD Banner](https://img.shields.io/badge/NIRD-Num%C3%A9rique_Inclusif_Responsable_Durable-green?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2-blue?style=for-the-badge&logo=react)

## 🎯 Vue d'ensemble

**Le Village Numérique Résistant** est une expérience web immersive et narrative conçue pour le **NIRD (Numérique Inclusif, Responsable et Durable) Challenge**. Inspirée par l'esprit d'Astérix, cette application raconte l'histoire d'un village qui résiste à l'empire Big Tech, promouvant l'éducation numérique souveraine, l'open source, et la sobriété numérique.

### 🏆 Caractéristiques Principales

- ✨ **Design Premium Award-Winning** : Interface digne d'Awwwards avec animations GSAP avancées
- 🎬 **Narration Immersive** : Parcours de défilement horizontal/vertical avec 5 scènes cinématiques
- 🎮 **Simulations Interactives** : Choix utilisateur avec impact en temps réel sur l'écologie, les coûts et la liberté
- 🛠️ **Showcase de Solutions** : Cartes 3D magnétiques présentant l'arsenal NIRD (Linux, open-source, etc.)
- 🚀 **Animations Fluides** : Lenis smooth scroll, GSAP ScrollTrigger, Framer Motion
- 🎨 **Effets Visuels Époustouflants** : Parallaxe, glassmorphisme, boutons magnétiques, particules animées

## 🎨 Section par Section

### 1. 🏛️ Hero Section

- Scène d'introduction parallaxe avec l'Empire Big Tech au-dessus
- Titre animé avec GSAP
- Statistiques de résistance en glassmorphisme
- Indicateur de scroll animé

### 2. 📜 Narrative Journey (Horizontal Scroll)

- **Scene 1** : Le Problème (licences, obsolescence)
- **Scene 2** : L'Empire Big Tech (contrôle total)
- **Scene 3** : La Résistance Commence (Linux, reconditionnement)
- **Scene 4** : Les Solutions NIRD (outils open-source)
- **Scene 5** : Construire un Établissement Libre (transformation)

### 3. ⚡ Interactive Simulation

- Choix entre :
  - Matériel neuf vs Reconditionné
  - Windows vs Linux
  - Cloud externe vs Hébergement local
  - Suites propriétaires vs Open Source
- Tableau de bord d'impact en temps réel
- Niveau de résistance dynamique

### 4. 🛠️ Solutions Showcase

Cartes 3D interactives avec effet de perspective :

- Systèmes d'exploitation (Ubuntu, Linux Mint, Debian)
- Reconditionnement (économie circulaire)
- Suite bureautique (LibreOffice, GIMP, Inkscape)
- LMS (Moodle, Chamilo, BigBlueButton)
- Cloud & Stockage (Nextcloud, Seafile)
- Communauté & Support
- Serveurs (YunoHost, Docker, Proxmox)
- Outils de maintenance

### 5. 🎊 Final CTA

- Village lumineux (effet de victoire)
- Empire en fading
- Effet de particules explosives
- Statistiques communautaires
- Appels à l'action multiples

## 🛠️ Stack Technique

### Core

- ⚛️ **React 19.2** - Bibliothèque UI
- ⏭️ **Next.js 16** - Framework React avec App Router
- 📘 **TypeScript** - Typage statique

### Styling

- 🎨 **Tailwind CSS 4** - Framework CSS utility-first
- 🌈 **CSS Variables** - Palette de couleurs NIRD personnalisée
- 💎 **Glassmorphism** - Effets de verre moderne

### Animations

- 🎬 **GSAP + ScrollTrigger** - Animations et scroll complexes
- 🌊 **Lenis** - Smooth scroll ultra-fluide
- 🎭 **Framer Motion** - Animations React déclaratives

### Icons & Typography

- 🔤 **Google Fonts** : Outfit (body), Space Grotesk (headings)
- 🎯 **Lucide React** - Icônes modernes

## 📦 Installation

```bash
# Cloner le repo
git clone <repo-url>
cd LaVillageLibre

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## 🎨 Palette de Couleurs NIRD

```css
--forest-green: #2d5016      /* Résistance, nature */
--warm-yellow: #f4c430        /* Optimisme, énergie */
--parchment: #f4e8d0          /* Texte, vintage */
--deep-blue: #0f1e3d          /* Profondeur, tech */
--neon-cyan: #00ffff          /* Digital, moderne */
--empire-red: #8b0000         /* Menace Big Tech */
```

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
npm run build
vercel --prod
```

### Autres plateformes

```bash
npm run build
npm start
```

## 📁 Structure du Projet

```
LaVillageLibre/
├── app/
│   ├── globals.css          # Styles globaux + palette NIRD
│   ├── layout.tsx           # Layout avec SEO
│   └── page.tsx             # Page principale
├── components/
│   ├── animations/
│   │   └── SmoothScroll.tsx # Wrapper Lenis
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── NarrativeJourney.tsx
│   │   ├── InteractiveSimulation.tsx
│   │   ├── SolutionsShowcase.tsx
│   │   └── FinalCTA.tsx
│   └── ui/
│       ├── LoadingScreen.tsx
│       └── MagneticButton.tsx
└── package.json
```

## ✨ Fonctionnalités Techniques

### Animations GSAP

- Timeline complexes avec stagger
- ScrollTrigger pour parallaxe et horizontal scroll
- Animations au scroll fluides et performantes

### Smooth Scroll (Lenis)

- Défilement ultra-fluide avec physique réaliste
- Intégration complète avec GSAP ScrollTrigger
- Compatible mobile avec multiplicateur de touch

### Effets 3D

- Cartes avec perspective et tilt au survol
- Transformations translateZ pour profondeur
- Effet magnétique sur boutons

### Performance

- Lazy loading des composants
- Optimisation des animations (GPU)
- Images optimisées Next.js

## 🎯 Objectifs NIRD

Cette application illustre les valeurs NIRD :

- ♻️ **Responsabilité** : Reconditionnement, sobriété numérique
- 🔓 **Liberté** : Open source, pas de vendor lock-in
- 🌍 **Durabilité** : Réduction CO₂, économie circulaire
- 🤝 **Inclusivité** : Accessibilité, communauté, partage

## 📝 Personnalisation

### Modifier les couleurs

Éditez les variables CSS dans `app/globals.css` :

```css
:root {
  --forest-green: #votre-couleur;
  ...;
}
```

### Ajouter des scènes

Ajoutez des objets dans le tableau `scenes` de `NarrativeJourney.tsx`

### Nouvelles solutions

Modifiez le tableau `solutions` dans `SolutionsShowcase.tsx`

## 🤝 Contribution

Les contributions sont bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est open source et disponible sous licence libre pour promouvoir les valeurs NIRD.

## 🙏 Remerciements

- **Communauté NIRD** pour l'inspiration
- **Astérix** pour l'esprit de résistance
- **Open Source Community** pour les outils formidables

---

<div align="center">

**🌱 Construit avec passion pour un numérique libre, responsable et durable 🌱**

[Rejoindre la Communauté](#) • [Documentation](#) • [Contribuer](#)

</div>
