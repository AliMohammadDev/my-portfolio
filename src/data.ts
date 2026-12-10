import type { Translation } from './lang/en';

// Keep links, identifiers, and numeric facts independent of the displayed language.
export const personalData = {
  "email": "aloshmohammad2001@gmail.com",
  "phone": "+963951548685",
  "github": "https://github.com/AliMohammadDev",
  "linkedin": "https://www.linkedin.com/in/aliahmedmohammad",
  "experienceYears": 5,
  "projectsCount": 10
};

export type Skill = { id: keyof Translation['skills']['names']; level: number };
export const skills: Record<'backend' | 'frontend', Skill[]> = {
  "backend": [
    {
      "id": "laravel",
      "level": 95
    },
    {
      "id": "node",
      "level": 90
    },
    {
      "id": "express",
      "level": 85
    },
    {
      "id": "restApi",
      "level": 95
    },
    {
      "id": "mysql",
      "level": 90
    },
    {
      "id": "mongodb",
      "level": 80
    },
    {
      "id": "architecture",
      "level": 85
    },
    {
      "id": "docker",
      "level": 75
    }
  ],
  "frontend": [
    {
      "id": "react",
      "level": 85
    },
    {
      "id": "next",
      "level": 80
    },
    {
      "id": "typescript",
      "level": 75
    },
    {
      "id": "tailwind",
      "level": 95
    },
    {
      "id": "shadcn",
      "level": 95
    }
  ]
};

export type ProjectCategory = Exclude<keyof Translation['projects']['categories'], 'all'>;
export type Project = {
  id: keyof Translation['projects']['items'];
  tech: string[];
  image: string;
  imagePosition?: string;
  demo?: string;
  category: ProjectCategory;
};
export const projects: Project[] = [
  {
    "id": "kadrx",
    "tech": [
      "API Development",
      "Role-Based Access"
    ],
    "image": `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/projects/kadrx.png`,
    "imagePosition": "right top",
    "demo": "https://kadrx.com/",
    "category": "backend"
  },
  {
    "id": "1",
    "tech": [
      "Laravel",
      "MySQL",
      "Tailwind CSS",
      "Reverb"
    ],
    "image": "https://images.unsplash.com/photo-1766675122854-28fc70f50132?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW5uaXMlMjBjb3VydCUyMG91dGRvb3J8ZW58MXx8fHwxNzcwNDUzOTM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "demo": "https://elite-racket.com/",
    "category": "backend"
  },
  {
    "id": "2",
    "tech": [
      "Laravel",
      "Filament",
      "PWA",
      "MySQL"
    ],
    "image": "https://t4.ftcdn.net/jpg/05/69/21/75/240_F_569217527_O9eTUdEmBURUpxzawhBANGQfVPPPnBr8.jpg",
    "demo": "https://almanzel-alhadith.com/",
    "category": "ecommerce"
  },
  {
    "id": "3",
    "tech": [
      "Laravel",
      "Filament",
      "MySQL",
      "PWA"
    ],
    "image": "https://cdn.dribbble.com/userupload/3060498/file/original-6cf9876badef099d8d0a3cd4fd421cec.png?resize=400x0",
    "category": "ecommerce"
  },
  {
    "id": "4",
    "tech": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "VR Tech"
    ],
    "image": "https://res.cloudinary.com/dzvrf9xe3/image/upload/v1778485575/screencapture-capella-voom-cc-master-plan-2026-05-11-10_45_32_ayrolc.png",
    "demo": "https://capella.voom.cc/",
    "category": "saas"
  },
  {
    "id": "5",
    "tech": [
      "Node.js",
      "Express",
      "MongoDB",
      "TypeScript"
    ],
    "image": "https://images.klipfolio.com/website/public/bf9c6fbb-06bf-4f1d-88a7-d02b70902bd1/data-dashboard.png",
    "category": "saas"
  },
  {
    "id": "6",
    "tech": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "VR Tech"
    ],
    "image": "https://res.cloudinary.com/dzvrf9xe3/image/upload/v1778412627/screencapture-noll-compound-voom-cc-master-plan-2026-05-10-14_29_18_p3naa6.png",
    "demo": "https://noll-compound.voom.cc/",
    "category": "saas"
  },
  {
    "id": "7",
    "tech": [
      "WordPress",
      "Elementor",
      "PHP",
      "CSS"
    ],
    "image": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
    "demo": "https://ocgroup.ae/",
    "category": "wordpress"
  },
  {
    "id": "8",
    "tech": [
      "WordPress",
      "Elementor",
      "PHP",
      "CSS"
    ],
    "image": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    "demo": "https://civicrete.com/",
    "category": "wordpress"
  },
  {
    "id": "10",
    "tech": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite"
    ],
    "image": "https://assets.tastyigniter.com/media/uploads/364/Streamline-Your-Restaurant-Efficiency-with-Our-Online-Ordering-System.jpeg",
    "demo": "https://del-ve.netlify.app/",
    "category": "fullstack"
  }
];

export const services: { id: keyof Translation['services']['items']; icon: 'Server' | 'Code' | 'LayoutDashboard' | 'ShoppingBag' }[] = [
  {
    "id": "backend",
    "icon": "Server"
  },
  {
    "id": "api",
    "icon": "Code"
  },
  {
    "id": "dashboards",
    "icon": "LayoutDashboard"
  },
  {
    "id": "ecommerce",
    "icon": "ShoppingBag"
  }
];

export const experience: { id: keyof Translation['experience']; url: string }[] = [
  {
    "id": "nouh",
    "url": "https://www.nouh-agency.com/"
  },
  {
    "id": "voom",
    "url": "https://www.voom.ltd/"
  }
];
