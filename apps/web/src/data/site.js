const brand = 'Ismael Decor'
const phone = '+237 681 458 358'

export const whatsappLink = (message) =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`

export const site = {
  brand: {
    name: 'Ismael',
    accent: 'Decor',
    fullName: brand,
    tagline: "Créez un cadre de vie d'exception",
  },
  contact: {
    phone,
    email: 'dountsopnaouel@gmail.com',
    address: 'Bafoussam, Cameroun',
    socials: [
      { label: 'WA', href: whatsappLink('Bonjour, je souhaite vous contacter.') },
    ],
  },
  nav: [
    { label: 'Accueil', href: '#accueil', active: true },
    { label: 'Nos services', href: '#services', dropdown: true },
    { label: 'Nos réalisations', href: '#realisations' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Nos inspirations', href: '#galerie' },
    { label: 'À propos', href: '#contact', dropdown: true },
    { label: 'Contact', href: '#contact' },
  ],
  quoteCta: 'Demander un devis',
  hero: {
    title: ['Décoration Intérieure', 'Luxe &'],
    accent: 'Élégance',
    description: 'Transformez vos espaces en lieux uniques, modernes et harmonieux.',
    benefits: [
      'Design moderne et personnalisé',
      'Aménagement haut de gamme',
      'Conseils professionnels',
    ],
    primaryCta: 'Découvrir nos services',
    secondaryCta: 'Voir nos réalisations',
    image: '/images/salle2.jpg',
    imageAlt: 'Salon de luxe',
  },
  services: {
    title: 'Nos Services',
    subtitle: 'Des solutions complètes pour un intérieur qui vous ressemble',
    items: [
      { icon: 'Sofa', title: "Aménagement d'intérieur", text: 'Optimisez vos espaces avec style.' },
      { icon: 'PaintRoller', title: 'Décoration & Couleurs', text: 'Apportez de la vie à vos murs.' },
      { icon: 'Lamp', title: 'Faux Plafonds & Éclairage', text: 'Créez une ambiance unique.' },
      { icon: 'Armchair', title: 'Mobilier & Accessoires', text: 'Choisissez le style qui vous inspire.' },
      { icon: 'Box', title: 'Conseil & Design 3D', text: 'Visualisez votre projet avant réalisation.' },
    ],
  },
  realisations: {
    title: 'Nos Réalisations',
    subtitle: 'Découvrez quelques-uns de nos projets qui font la différence.',
    cta: 'Voir plus de projets',
    images: [
      { src: '/images/salon.jpg', alt: `Salon réalisé par ${brand}` },
      { src: '/images/chambre.jpg', alt: `Chambre réalisée par ${brand}` },
      { src: '/images/salle-a-manger.jpg', alt: `Salle à manger réalisée par ${brand}` },
    ],
  },
  about: {
    title: 'À propos de nous',
    text: `${brand} est une entreprise spécialisée dans la décoration intérieure. Nous mettons notre expertise et notre créativité au service de vos projets pour créer des espaces élégants, fonctionnels et confortables.`,
    points: [
      'Une équipe de professionnels passionnés',
      'Un accompagnement personnalisé',
      'Une qualité irréprochable',
    ],
    cta: 'En savoir plus',
    image: '/images/villa.jpg',
    imageAlt: 'Villa',
    quote: ['Votre satisfaction,', 'notre priorité !'],
  },
  testimonials: {
    title: 'Ils nous font confiance',
    subtitle: 'Découvrez les témoignages de nos clients satisfaits',
    items: [
      {
        name: 'Mme MANGA Sophie',
        img: '/images/client1.jpg',
        text: `Une équipe professionnelle et des idées très créatives. Merci ${brand} !`,
      },
      {
        name: 'M. TCHATCHOUA Didier',
        img: '/images/client2.jpg',
        text: 'Mon salon est devenu un espace moderne et élégant. Excellent travail !',
      },
      {
        name: 'Mme FOTSO Marie',
        img: '/images/client3.jpg',
        text: 'Un service impeccable et un résultat au-delà de mes attentes.',
      },
    ],
    stars: 5,
  },
  newsletter: {
    title: 'Abonnez-vous à notre newsletter',
    subtitle: 'Recevez nos dernières tendances et inspirations déco.',
    placeholder: 'Votre adresse e-mail',
    cta: "S'abonner",
    followTitle: 'Suivez-nous',
  },
  footer: {
    links: ['Accueil', 'Nos services', 'Nos réalisations', 'À propos', 'Contact'],
    payments: [
      { label: 'MTN MoMo', className: 'rounded bg-yellow-400 px-3 py-3 text-blue-900' },
      { label: 'Orange Money', className: 'rounded bg-black px-3 py-3 text-orange-400' },
      { label: 'VISA', className: 'rounded bg-white px-3 py-3 italic text-blue-800' },
    ],
    copyright: `© 2026 ${brand}. Tous droits réservés. | Design & Développement par Innovation Boys`,
    tagline: "Décorons aujourd'hui, vivons mieux demain !",
  },
}
