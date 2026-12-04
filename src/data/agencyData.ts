import { ProjectItem, ServiceItem, ProposalInfo } from '../types';

export const PROPOSALS: ProposalInfo[] = [
  {
    id: 'editorial',
    name: 'Proposition 01 — Editorial Gallery',
    tagline: 'Inspirée des revues d\'architecture & portfolios de studios d\'exception',
    description: 'Fond blanc cassé, noir profond, typographie serif de caractère, galerie horizontale et grand espace négatif.',
    badge: 'Direction 01 · Editorial'
  },
  {
    id: 'art-object',
    name: 'Proposition 02 — Art Object',
    tagline: 'Expérience contemporaine, typographie monumentale & asymétrie',
    description: 'Fond sombre architectural, numérotation sculpturale, images flottantes et apparitions au survol.',
    badge: 'Direction 02 · Avant-Garde'
  },
  {
    id: 'quiet-luxury',
    name: 'Proposition 03 — Quiet Luxury',
    tagline: 'Sobriété intemporelle, nuances sable & matières nobles',
    description: 'Palette minérale (ivoire, beige travertine, bronze), rythme posé, élégance discrète et équilibre absolu.',
    badge: 'Direction 03 · Intemporel'
  }
];

export const AGENCY_INFO = {
  name: 'Inspiration by RA',
  monogram: 'IN by RA',
  tagline: 'décoration, design d\'intérieur, ameublement',
  subtitle: 'Décoration · Design d\'Intérieur · Ameublement',
  locations: 'Agadir · Marrakech · Casablanca · International',
  address: 'NR 3 Rue Al Khansa, Cité Dakhla — Agadir, Maroc',
  officeAddress: 'Galerie Mamounia, Bureau 10, 1er étage, Immeuble C — Agadir 80000',
  email: 'inspirationbyra@gmail.com',
  website: 'www.inspirationbyra.ma',
  phone: '+212 (0) 5 28 23 06 32',
  whatsappUrl: 'https://api.whatsapp.com/send/?phone=212724471185&text&type=phone_number&app_absent=0',
  instagram: 'inspiration_by_ra',
  instagramUrl: 'https://www.instagram.com/inspiration_by_ra/',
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
    editorial: '« Un univers raffiné dédié à la décoration, au design d’intérieur et à l’ameublement sur mesure. L’art du geste personnalisé. »',
    artObject: 'L’espace n’est pas un simple décor : c’est une œuvre sur mesure où design d’intérieur, textures nobles et mobilier exclusif dialoguent en harmonie.',
    quietLuxury: 'Une élégance discrète et intemporelle. Quand la justesse des proportions rencontre la haute facture de l’artisanat d’art.'
  },
  aboutBio: 'Inspiration by RA réunit trois vocations complémentaires : la décoration subtile, le design d’intérieur sur mesure et l’ameublement de haute facture. Basée à Agadir et intervenant sur des résidences privées, villas de bord de mer et demeures de prestige au Maroc et à l’international, l’agence façonne des intérieurs où chaque volume, chaque matière et chaque pièce de mobilier racontent une histoire d’émotion et de sur-mesure.'
};

export const HERO_VIDEO = {
  src: 'https://assets.mixkit.co/videos/preview/mixkit-modern-living-room-with-sunlight-and-shadows-42790-large.mp4',
  fallbackImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=85'
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hotel-particulier-monceau',
    title: 'Hôtel Particulier Monceau',
    location: 'Paris VIIIe',
    type: 'Résidence Privée',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85',
    description: 'Restructuration totale d’une demeure 1880 de 650 m². Dialogue entre boiseries préservées, cheminées en marbre d’Arles et mobilier sculptural en noyer massif.',
    materials: ['Marbre d’Arles', 'Noyer d’Amérique', 'Chaux naturelle', 'Laiton bruni'],
    surface: '650 m²'
  },
  {
    id: 'villa-brise-marine',
    title: 'Villa Cap d’Antibes',
    location: 'Côte d’Azur',
    type: 'Propriété Balnéaire',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85',
    description: 'Une architecture minérale face à la Méditerranée. Baies sans menuiseries apparentes, dalles de travertin brut et terrasses en restanques sculptées.',
    materials: ['Travertin romain', 'Béton brut poli', 'Chêne blanchi', 'Lin brut'],
    surface: '480 m²'
  },
  {
    id: 'penthouse-quai-orsay',
    title: 'Penthouse Quai d’Orsay',
    location: 'Paris VIIe',
    type: 'Appartement de Collectionneur',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85',
    description: 'Surplombant la Seine, une boîte de lumière pensée pour accueillir une collection d’art d’après-guerre. Cloisons escamotables et finitions minérales sans jointure.',
    materials: ['Plâtre stuc vénitien', 'Acier noirci', 'Chêne teinté', 'Granit impérial'],
    surface: '320 m²'
  },
  {
    id: 'refuge-alpin-verbier',
    title: 'Chalet Minéral Verbier',
    location: 'Valais, Suisse',
    type: 'Refuge Privé',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1800&q=85',
    description: 'Réinterprétation contemporaine de l’habitat alpin. Pierre de Vals texturée, troncs équarris et larges baies cadrant les sommets enneigés.',
    materials: ['Pierre de Vals', 'Mélèze brossé', 'Cuir sellier', 'Bronze patiné'],
    surface: '540 m²'
  },
  {
    id: 'atelier-sculptural-marais',
    title: 'Atelier Sculptural',
    location: 'Paris IIIe',
    type: 'Loft & Espace de Création',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1800&q=85',
    description: 'Ancienne manufacture transformée en espace d’habitation et d’exposition. Verrières d’atelier d’origine et enfilades épurées.',
    materials: ['Béton lissé', 'Acier laminé', 'Chêne huilé', 'Verre strié'],
    surface: '280 m²'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Design d’Intérieur & Architecture Spatiale',
    shortDesc: 'Repenser les volumes, fluidifier les circulations et magnifier la lumière naturelle de votre demeure.',
    fullDesc: 'Du plan directeur aux détails d’exécution les plus minutieux, nous concevons des espaces harmonieux où chaque ligne répond à une intention architecturale précise. Études de faisabilité, plans techniques, modélisations 3D immersives et optimisation complète des volumes.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    deliverables: ['Études d’avant-projet & rendus 3D photoréalistes', 'Plans techniques d’agencement & cloisons', 'Mise en lumière & scénographie des flux']
  },
  {
    number: '02',
    title: 'Décoration & Curation de Matières',
    shortDesc: 'Palettes chromatiques sensibles, étoffes de maisons d’exception, luminaires sculpturaux et objets d’art.',
    fullDesc: 'La décoration selon Inspiration by RA est un art du subtil : marier la douceur d’un lin lavé à la force brute d’une chaux ferrée, composer un dialogue intime entre luminaires vintage de collection, pièces contemporaines et œuvres d’art soigneusement choisies.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
    deliverables: ['Planches d’ambiance & harmonies de matières', 'Curation de textiles d’éditeurs & rideaux sur mesure', 'Sélection d’œuvres d’art & luminaires de collection']
  },
  {
    number: '03',
    title: 'Ameublement & Mobilier sur Mesure',
    shortDesc: 'Dessin de pièces exclusives, ébénisterie d’art, marbrerie et sélection de grands designers.',
    fullDesc: 'Parce qu’un intérieur haut de gamme exige des créations qui n’existent nulle part ailleurs, nous dessinons du mobilier exclusif : tables de banquet en travertin sculpté, canapés aux proportions parfaites, bibliothèques monumentales en noyer et agencements de dressing d’art.',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=85',
    deliverables: ['Dessin & plans d’ébénisterie sur mesure', 'Sélection de marbres & bois nobles en carrière', 'Collaboration avec compagnons du devoir & artisans d’art']
  },
  {
    number: '04',
    title: 'Direction de Projet Clé en Main',
    shortDesc: 'Accompagnement intégral du premier croquis jusqu’à l’installation finale de vos espaces de vie.',
    fullDesc: 'Nous orchestrons l’intégralité de votre projet avec une exigence absolue de confidentialité et de rigueur. Sélection des entreprises qualifiées, gestion des plannings, contrôle continu des finitions et mise en scène finale jusque dans le moindre détail.',
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=85',
    deliverables: ['Ordonnancement & pilotage de chantier d’art', 'Contrôle qualité & respect des délais', 'Installation, aménagement & mise en scène finale']
  }
];

export const ABOUT_IMAGE = 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85';
