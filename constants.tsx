
import { Course } from './types';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: "Koffi Anderson",
    role: "Ancien étudiant en Web Dev",
    content: "Grâce à ORIDIS ACADEMY, j'ai pu lancer ma propre agence de création web en seulement 6 mois. L'accompagnement des formateurs est exceptionnel et très orienté pratique.",
    avatar: "https://i.pravatar.cc/150?u=koffi",
    rating: 5
  },
  {
    id: '2',
    name: "Awa Sidibé",
    role: "Diplômée en Graphisme",
    content: "La formation en graphisme est complète. J'ai appris à maîtriser toute la suite Adobe. Aujourd'hui, je travaille en tant que freelance pour des clients à l'international.",
    avatar: "https://i.pravatar.cc/150?u=awa",
    rating: 5
  },
  {
    id: '3',
    name: "Moussa Fofana",
    role: "Expert en Vidéosurveillance",
    content: "Une formation technique de haut niveau. On manipule le matériel dès la première semaine. Je recommande vivement pour ceux qui veulent un métier concret.",
    avatar: "https://i.pravatar.cc/150?u=moussa",
    rating: 5
  },
  {
    id: '4',
    name: "Clarisse Yao",
    role: "Community Manager Senior",
    content: "Le module sur la stratégie social media a changé ma vision du marketing. J'ai doublé l'engagement des pages que je gère actuellement.",
    avatar: "https://i.pravatar.cc/150?u=clarisse",
    rating: 4
  }
];

export const COURSES: Course[] = [
  {
    id: 'web-dev',
    title: "Création de site web (Code & No-code)",
    description: "Apprenez à concevoir des sites web modernes avec React, WordPress ou Bubble.",
    category: 'Tech',
    icon: 'code',
    duration: "12 Semaines",
    longDescription: "Maîtrisez les outils de développement web les plus demandés. Que vous souhaitiez coder de A à Z avec des langages comme HTML, CSS et JavaScript/React, ou utiliser des outils visuels performants comme WordPress ou Bubble, cette formation vous rendra opérationnel rapidement.",
    prerequisites: ["Connaissances de base en informatique", "Accès à un ordinateur"],
    instructor: {
      name: "Ahmed Diop",
      role: "Senior Fullstack Developer",
      bio: "Expert avec plus de 10 ans d'expérience dans la création d'architectures web complexes.",
      image: "https://i.pravatar.cc/150?u=ahmed"
    }
  },
  {
    id: 'monetization',
    title: "Monétisation de sites web",
    description: "Transformez votre trafic en revenus passifs grâce à l'affiliation et Google AdSense.",
    category: 'Marketing',
    icon: 'monetize',
    duration: "6 Semaines",
    longDescription: "Stratégies avancées de monétisation. Apprenez à optimiser vos annonces, gérer des régies publicitaires et maximiser la valeur de chaque visiteur. Nous couvrons le SEO, l'E-mail marketing et les plateformes d'affiliation.",
    prerequisites: ["Posséder un site web ou blog (ou projet en cours)", "Bases en marketing digital"],
    instructor: {
      name: "Sarah Koné",
      role: "Digital Strategist",
      bio: "Spécialiste de la croissance organique et de la monétisation publicitaire.",
      image: "https://i.pravatar.cc/150?u=sarah"
    }
  },
  {
    id: 'app-dev',
    title: "Création d'application web & mobile",
    description: "Développez des applications natives et hybrides pour iOS et Android.",
    category: 'Tech',
    icon: 'app',
    duration: "16 Semaines",
    longDescription: "Concevez des expériences utilisateur fluides. Apprenez le cycle complet de développement mobile avec React Native et Flutter, du design UI/UX au déploiement sur l'App Store et Google Play.",
    prerequisites: ["Bases en JavaScript recommandées", "Logique de programmation"],
    instructor: {
      name: "Marc Traoré",
      role: "Mobile App Architect",
      bio: "Passionné par les applications performantes et les interfaces élégantes.",
      image: "https://i.pravatar.cc/150?u=marc"
    }
  },
  {
    id: 'cm',
    title: "Community Management",
    description: "Devenez l'ambassadeur digital des marques et gérez leurs communautés.",
    category: 'Marketing',
    icon: 'users',
    duration: "8 Semaines",
    longDescription: "Maîtrisez Facebook, Instagram, LinkedIn et TikTok. Apprenez à créer du contenu viral, gérer la publicité (Ads Manager) et la réputation en ligne d'une entreprise.",
    prerequisites: ["Aisance avec les réseaux sociaux", "Qualités rédactionnelles"],
    instructor: {
      name: "Isabelle Bamba",
      role: "Content Creator & CM",
      bio: "A géré les communautés de grandes marques internationales en Afrique de l'Ouest.",
      image: "https://i.pravatar.cc/150?u=isabelle"
    }
  },
  {
    id: 'graphic-design',
    title: "Graphisme Professionnel",
    description: "Maîtrisez Photoshop, Illustrator et InDesign pour vos créations visuelles.",
    category: 'Design',
    icon: 'palette',
    duration: "10 Semaines",
    longDescription: "Identité visuelle, logos, supports de communication papier et digital. Développez votre sens artistique avec les standards de l'industrie (Adobe Creative Cloud).",
    prerequisites: ["Sensibilité artistique", "Ordinateur avec suite Adobe"],
    instructor: {
      name: "Yao Koffi",
      role: "Art Director",
      bio: "Designer visuel primé spécialisé dans le branding et l'identité de marque.",
      image: "https://i.pravatar.cc/150?u=yao"
    }
  },
  {
    id: 'motion-design',
    title: "Motion Design",
    description: "Donnez vie à vos designs grâce à l'animation 2D et 3D avec After Effects.",
    category: 'Design',
    icon: 'motion',
    duration: "12 Semaines",
    longDescription: "Créez des vidéos animées percutantes, des génériques et des publicités dynamiques qui captent l'attention instantanément en utilisant After Effects et Cinema 4D.",
    prerequisites: ["Bases en graphisme (Photoshop/Illustrator)", "Ordinateur puissant"],
    instructor: {
      name: "David Kouamé",
      role: "Motion Artist",
      bio: "Spécialiste de l'animation pour les spots publicitaires télévisés.",
      image: "https://i.pravatar.cc/150?u=david"
    }
  },
  {
    id: 'sound-eng',
    title: "Ingénierie du Son",
    description: "Techniques de prise de voix, mixage et mastering professionnel.",
    category: 'Audiovisuel',
    icon: 'mic',
    duration: "14 Semaines",
    longDescription: "Maîtrisez le son dans ses moindres détails. Formation pratique sur DAW (Logic Pro, Pro Tools) pour la musique, le podcast et le cinéma.",
    prerequisites: ["Oreille musicale", "Curiosité technique"],
    instructor: {
      name: "Samuel Touré",
      role: "Audio Engineer",
      bio: "Ingénieur du son ayant travaillé sur de nombreux albums et bandes originales.",
      image: "https://i.pravatar.cc/150?u=samuel"
    }
  },
  {
    id: 'security',
    title: "Installation d'équipements de surveillance",
    description: "Pose et configuration de caméras, alarmes et systèmes de sécurité.",
    category: 'Sécurité',
    icon: 'cctv',
    duration: "6 Semaines",
    longDescription: "Expertise technique en sécurité électronique. Apprenez à installer, paramétrer et maintenir des systèmes de vidéosurveillance IP et analogiques, ainsi que des contrôles d'accès.",
    prerequisites: ["Notions d'électricité de base", "Bonne condition physique"],
    instructor: {
      name: "Jean-Paul Kouadio",
      role: "Security Consultant",
      bio: "Expert en systèmes de protection électronique et infrastructures réseaux.",
      image: "https://i.pravatar.cc/150?u=jean-paul"
    }
  },
  {
    id: 'video-prod',
    title: "Cadrage et montage vidéo",
    description: "Réalisez des vidéos professionnelles du tournage à la post-production.",
    category: 'Audiovisuel',
    icon: 'video',
    duration: "10 Semaines",
    longDescription: "Apprenez les règles de composition, l'éclairage et le montage sur Premiere Pro pour raconter des histoires visuelles captivantes, du court-métrage au reportage.",
    prerequisites: ["Posséder une caméra ou un smartphone récent", "Passion pour l'image"],
    instructor: {
      name: "Marie-Louise Kouassi",
      role: "Filmmaker & Editor",
      bio: "Réalisatrice de documentaires passionnée par le storytelling visuel.",
      image: "https://i.pravatar.cc/150?u=marie"
    }
  },
  {
    id: 'chatbots',
    title: "Création et déploiement de chatbots",
    description: "Intégrez l'IA au service client en créant des agents conversationnels intelligents.",
    category: 'Tech',
    icon: 'bot',
    duration: "8 Semaines",
    longDescription: "Automatisez les interactions clients avec des chatbots intelligents sur WhatsApp, Messenger et sites web en utilisant des outils de NLP (Natural Language Processing).",
    prerequisites: ["Logique informatique", "Intérêt pour l'intelligence artificielle"],
    instructor: {
      name: "Bakary Sylla",
      role: "AI Developer",
      bio: "Ingénieur en IA spécialisé dans les interfaces conversationnelles et l'automatisation.",
      image: "https://i.pravatar.cc/150?u=bakary"
    }
  }
];

export const CONTACT_PHONE = "0158888946";
