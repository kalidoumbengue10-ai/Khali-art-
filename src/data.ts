import type { Product } from './types';

export const assetUrl = (path: string) => {
  if (/^(?:https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
};

export const SITE = {
  name: 'Khalil Diallo Art',
  phoneDisplay: '75 834 75 95',
  phoneInternational: '221758347595',
  email: 'id6772904@gmail.com',
  location: 'Kaolack · Nioro, Sénégal',
  whatsappBase: 'https://wa.me/221758347595',
};

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'portrait-a4-essentiel',
    name: 'Portrait Essentiel',
    shortName: 'Essentiel A4',
    description: 'Un portrait solo au crayon, précis et intime, à partir de votre photo préférée.',
    format: 'A4',
    price: 25000,
    image: '/artworks/art-04.jpeg',
    active: true,
    stock: 4,
    badge: 'Prix proposé',
  },
  {
    id: 'portrait-a3-signature',
    name: 'Portrait Signature',
    shortName: 'Signature A3',
    description: 'Plus de présence et de détails pour un cadeau d’anniversaire ou un hommage.',
    format: 'A3',
    price: 45000,
    image: '/artworks/art-05.jpeg',
    active: true,
    stock: 3,
    badge: 'Le plus demandé',
  },
  {
    id: 'portrait-duo-a3',
    name: 'Portrait Duo',
    shortName: 'Duo A3',
    description: 'Deux visages réunis dans une même composition pour couple, amis ou famille.',
    format: 'A3',
    price: 65000,
    image: '/artworks/art-02.jpeg',
    active: true,
    stock: 2,
    badge: 'Cadeau couple',
  },
  {
    id: 'portrait-a2-collection',
    name: 'Grand Portrait Collection',
    shortName: 'Collection A2+',
    description: 'Un grand format spectaculaire, travaillé pour devenir la pièce forte d’un intérieur.',
    format: 'A2+',
    price: 85000,
    image: '/artworks/art-01.jpeg',
    active: true,
    stock: 1,
    badge: 'Commande limitée',
  },
  {
    id: 'portrait-heritage-a3',
    name: 'Portrait Héritage',
    shortName: 'Héritage A3',
    description: 'Un portrait de mémoire réalisé avec une attention particulière aux traits et à la présence.',
    format: 'A3',
    price: 50000,
    image: '/artworks/art-03.jpeg',
    active: true,
    stock: 2,
    badge: 'Hommage',
  },
  {
    id: 'portrait-encadre-a3',
    name: 'Portrait Encadré',
    shortName: 'Encadré A3',
    description: 'Portrait A3 livré avec une présentation encadrée, prêt à être offert.',
    format: 'A3',
    price: 60000,
    image: '/artworks/art-16.jpeg',
    active: true,
    stock: 2,
    badge: 'Cadre inclus',
  },
  {
    id: 'portrait-vision-a3',
    name: 'Portrait Vision',
    shortName: 'Vision A3',
    description: 'Une composition expressive qui associe portrait réaliste et symbole graphique.',
    format: 'A3',
    price: 55000,
    image: '/artworks/art-19.jpeg',
    active: true,
    stock: 2,
    badge: 'Création artistique',
  },
  {
    id: 'illustration-joola-a3',
    name: 'Illustration Mémoire',
    shortName: 'Mémoire A3',
    description: 'Une scène ou un lieu chargé d’histoire, interprété au graphite sur commande.',
    format: 'A3',
    price: 45000,
    image: '/artworks/art-13.jpeg',
    active: true,
    stock: 2,
    badge: 'Hors portrait',
  },
];

export const FAQS = [
  {
    question: 'Comment commander un portrait personnalisé ?',
    answer: 'Choisissez un format, ajoutez-le au panier puis envoyez la commande sur WhatsApp. Khalil vous demandera ensuite la photo de référence et confirmera les détails avant de commencer.',
  },
  {
    question: 'Quels formats sont disponibles ?',
    answer: 'Les formats proposés sont A4, A3 et A2+. Les prix affichés sont des propositions initiales et peuvent évoluer selon le nombre de personnes, le cadrage et le niveau de détail.',
  },
  {
    question: 'Quels moyens de paiement acceptez-vous ?',
    answer: 'Wave, Orange Money et carte bancaire sont proposés dans le parcours. Le paiement automatisé sera activé après connexion des comptes marchands ; pour l’instant, Khalil confirme les instructions directement sur WhatsApp.',
  },
  {
    question: 'Combien de temps faut-il pour recevoir le portrait ?',
    answer: 'Le délai dépend du format, du niveau de détail et du nombre de commandes en cours. Les commandes étant limitées, le créneau et la livraison sont confirmés personnellement avant paiement.',
  },
];

export const GALLERY = [
  '/artworks/art-01.jpeg', '/artworks/art-02.jpeg', '/artworks/art-03.jpeg',
  '/artworks/art-04.jpeg', '/artworks/art-05.jpeg', '/artworks/art-07.jpeg',
  '/artworks/art-10.jpeg', '/artworks/art-13.jpeg', '/artworks/art-14.jpeg',
  '/artworks/art-15.jpeg', '/artworks/art-18.jpeg', '/artworks/art-19.jpeg',
  '/artworks/art-21.jpeg', '/artworks/art-22.jpeg', '/artworks/art-25.jpeg',
  '/artworks/art-26.jpeg',
];

export const formatXof = (value: number) => `${new Intl.NumberFormat('fr-FR').format(value)} FCFA`;

