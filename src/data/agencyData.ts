import { ProjectItem, ServiceItem, ProposalInfo } from '../types';

export const PROPOSALS: ProposalInfo[] = [
  {
    id: 'editorial',
    name: 'Proposition 01 — Editorial Gallery',
    tagline: 'Inspirée des revues d\'architecture & portfolios de studios d\'exception',
    description: 'Fond blanc cassé, noir profond, typographie serif de caractère, galerie horizontale et grand espace négatif.',
    badge: 'Direction 01 · Editorial'
  }
];

export const AGENCY_INFO = {
  name: 'Inspiration by RA',
  founder: 'Rachida Akherraz',
  founderRole: 'CEO & Designer',
  monogram: 'IN by RA',
  tagline: 'décoration, design d\'intérieur, aménagement',
  subtitle: 'Décoration · Design d\'Intérieur · Aménagement',
  locations: 'Tanger · Agadir · Casablanca · Rabat',
  address: 'N° 3, rue Al Khansa, Cité Dakhla, Agadir, Maroc',
  officeAddress: 'Galerie Mamounia, Bureau 10, 1er étage, Immeuble C — Agadir 80000',
  email: 'inspirationbyra@gmail.com',
  website: 'www.inspirationbyra.ma',
  phone: '+212 (0) 5 28 23 06 32',
  instagram: 'inspiration-by-ra',
  facebook: 'inspiration-by-ra',
  yearFounded: '2020',
  brandGuidelinesDate: 'Juillet 2026',
  legalInfo: {
    capital: '100 000.00 DHS',
    rc: '67211',
    if: '71742017',
    ice: '0036150673000018',
    tp: '48112654'
  },
  brandColors: {
    charcoalGreen: '#494E4A',
    warmTaupe: '#896F4C',
    softIvory: '#F3EEE9',
    offWhite: '#FAFAF8',
    richBlack: '#1D1D1D'
  },
  overview: 'Un univers raffiné dédié à la décoration, au design d\'intérieur et à l\'ameublement. L\'association d\'une typographie moderne et d\'une signature manuscrite apporte une touche de créativité, de proximité et de personnalisation.',
  manifesto: {
    editorial: '« Chaque matière raconte une histoire, chaque détail donne du caractère à votre intérieur. »',
    artObject: 'L’espace n’est pas un simple décor : c’est une œuvre sur mesure où design d’intérieur, textures nobles et mobilier exclusif dialoguent en harmonie.',
    quietLuxury: 'Une élégance discrète et intemporelle. Quand la justesse des proportions rencontre la haute facture de l’artisanat d’art.'
  },
  aboutBio: 'Chez Inspiration by RA, nous cultivons l’art de transformer les espaces à travers une sélection de matières, de textures et de finitions.'
};

export const HERO_VIDEO = {
  src: 'https://assets.mixkit.co/videos/preview/mixkit-modern-living-room-with-sunlight-and-shadows-42790-large.mp4',
  fallbackImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85'
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'residence-dar-al-bahar',
    title: 'Résidence Dar Al Bahar',
    location: 'Tanger',
    type: 'Résidence Privée',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85',
    description: 'Restructuration totale d’une demeure de 650 m² face au détroit. Dialogue entre boiseries sculptées, marbre clair et mobilier sur mesure en noyer massif.',
    materials: ['Marbre beige', 'Noyer massif', 'Chaux naturelle', 'Laiton bruni'],
    surface: '650 m²'
  },
  {
    id: 'villa-taghazout-bay',
    title: 'Villa Taghazout Bay',
    location: 'Agadir',
    type: 'Propriété Balnéaire',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85',
    description: 'Une architecture minérale face à l’Atlantique. Larges baies ouvertes sur l’océan, dalles de travertin brut et terrasses baignées de lumière.',
    materials: ['Travertin romain', 'Tadelakt minéral', 'Chêne blanchi', 'Lin brut'],
    surface: '480 m²'
  },
  {
    id: 'penthouse-anfa',
    title: 'Penthouse Anfa',
    location: 'Casablanca',
    type: 'Appartement de Collectionneur',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85',
    description: 'Au cœur d’Anfa, un écrin de lumière pensé pour une collection d’art contemporain. Parquets en chevron, habillages muraux et finitions sans jointure.',
    materials: ['Stuc vénitien', 'Acier noirci', 'Chêne teinté', 'Granit impérial'],
    surface: '320 m²'
  },
  {
    id: 'villa-souissi',
    title: 'Villa Souissi',
    location: 'Rabat',
    type: 'Demeure Privée',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1800&q=85',
    description: 'Réinterprétation contemporaine de l’architecture résidentielle à Souissi. Pierre naturelle texturée, moulures architecturales et larges ouvertures sur le jardin.',
    materials: ['Pierre naturelle', 'Cèdre brossé', 'Cuir sellier', 'Bronze patiné'],
    surface: '540 m²'
  },
  {
    id: 'riad-al-nour',
    title: 'Riad Al Nour',
    location: 'Marrakech',
    type: 'Demeure & Espace de Création',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1800&q=85',
    description: 'Espace d’habitation et de réception alliant traditions artisanales marocaines et lignes contemporaines épurées autour d’un patio central.',
    materials: ['Zellige artisanal', 'Bejmat naturel', 'Chêne huilé', 'Verre strié'],
    surface: '280 m²'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Parquets',
    shortDesc: 'Apportez chaleur, authenticité et élégance à vos espaces grâce à une sélection de revêtements de sol aux textures et finitions raffinées.',
    fullDesc: 'Apportez chaleur, authenticité et élégance à vos espaces grâce à une sélection de revêtements de sol aux textures et finitions raffinées.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    deliverables: ['Chêne massif & contrecollé', 'Finitions brossées & huilées', 'Pose traditionnelle & sur mesure']
  },
  {
    number: '02',
    title: 'Papiers peints',
    shortDesc: 'Transformez vos murs avec des motifs, des couleurs et des textures qui révèlent la personnalité de chaque intérieur.',
    fullDesc: 'Transformez vos murs avec des motifs, des couleurs et des textures qui révèlent la personnalité de chaque intérieur.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
    deliverables: ['Éditions panoramiques', 'Textures naturelles & textiles', 'Pose haute précision']
  },
  {
    number: '03',
    title: 'Moulures décoratives',
    shortDesc: 'Sublimez vos murs et plafonds avec des détails architecturaux qui allient caractère et raffinement.',
    fullDesc: 'Sublimez vos murs et plafonds avec des détails architecturaux qui allient caractère et raffinement.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    deliverables: ['Corniches & cimaises', 'Soubassements sculptés', 'Finitions architecturales']
  },
  {
    number: '04',
    title: 'Habillages muraux',
    shortDesc: 'Donnez du relief et de la profondeur à vos espaces grâce à des solutions décoratives contemporaines et élégantes.',
    fullDesc: 'Donnez du relief et de la profondeur à vos espaces grâce à des solutions décoratives contemporaines et élégantes.',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=85',
    deliverables: ['Panneaux acoustiques & bois', 'Revêtements minéraux', 'Reliefs sur mesure']
  },
  {
    number: '05',
    title: 'Design d’intérieur',
    shortDesc: 'Imaginez des espaces harmonieux où chaque matière, chaque couleur et chaque détail trouve naturellement sa place.',
    fullDesc: 'Imaginez des espaces harmonieux où chaque matière, chaque couleur et chaque détail trouve naturellement sa place.',
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=85',
    deliverables: ['Conception & modélisation 3D', 'Curation de matières & couleurs', 'Accompagnement complet']
  }
];

export const ABOUT_IMAGE = 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85';
