import perspex from './assets/images/work/perspex.webp';
import elecho from './assets/images/work/elecho.webp';
import glow from './assets/images/work/glow.webp';
import websites from './assets/images/work/websites.webp';

export const BIRTH_DATE = new Date(1999, 11, 7);

export const links = {
  email: 'jaspermeiracker@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jaspervandenmeiracker',
  github: 'https://github.com/Jasper123pyah',
  twoEscape: 'https://www.2escape.nl',
};

export const tagline = 'AI agents that do the work, and the software around them.';

export const intro = {
  lead: 'I lead AI and software at 2\u00a0Escape, a growth partner for luxury brands in home & interior and real estate.',
  body: (age: number) => [
    'Branding, content, marketing and sales all run through one system there, and that system is my job. I build the agents and integrations behind it, and the tools the team works in every day.',
    'I want AI to do the repetitive work, and I want the team to see what a campaign led to, down to the showroom appointment and the sale.',
    `I’m ${age}. I work best when things move fast and I can own the whole thing. Outside work I play chess and games, go to the gym, and look for new places to eat.`,
  ],
};

export const contactLine = 'Tell me what should run itself.';

export type WorkLink = { label: string; href: string };

export type WorkItem = {
  slug: string;
  name: string;
  role: string;
  description: string;
  image?: string;
  links: WorkLink[];
};

export const work: WorkItem[] = [
  {
    slug: 'perspex',
    name: 'PERSPEX',
    role: 'Full-stack developer, with Elecho',
    description:
      'A medical platform where company doctors, insurance physicians and case managers discuss patient cases securely. I built it in .NET and React, and it was ISO 27001 certified in 2026.',
    image: perspex,
    links: [{ label: 'perspex.health', href: 'https://perspex.health' }],
  },
  {
    slug: 'claudia',
    name: 'Claudia',
    role: 'AI & automation, Proforto',
    description:
      'A Mac Mini running OpenClaw, with agents that support Proforto’s departments. They write and test software in loops, help with performance marketing, and do reconciliation and bookings for finance.',
    links: [],
  },
  {
    slug: 'elecho',
    name: 'Elecho',
    role: 'Co-founder',
    description:
      'Elecho sets up AI employees for Dutch e-commerce, retail and wholesale companies. They take over repetitive work and run day and night. I also designed and built the site in Next.js.',
    image: elecho,
    links: [{ label: 'elecho.io', href: 'https://elecho.io' }],
  },
  {
    slug: 'glow',
    name: 'Glow 2023',
    role: 'Lead frontend developer & scrum master',
    description:
      'For Eindhoven’s light festival we built an installation where visitors made one artwork together, generated with Stable Diffusion. A team project at Fontys ICT.',
    image: glow,
    links: [
      {
        label: 'gloweindhoven.nl',
        href: 'https://gloweindhoven.nl/project/futures-of-glow-fontys-ict/',
      },
    ],
  },
  {
    slug: 'websites',
    name: 'Websites',
    role: 'Freelance, as Webyx',
    description:
      'Websites for small businesses. I design and build them myself.',
    image: websites,
    links: [
      { label: 'Customworks', href: 'https://customworks.nu' },
      { label: 'Taste of Home', href: 'https://taste-of-home.nl' },
      { label: 'Rayven Recordings', href: 'https://rayvenrecordings.nl' },
      { label: 'Gabz Hair', href: 'https://gabzhair.nl' },
    ],
  },
];

export type PathItem = {
  period: string;
  title: string;
  org: string;
  detail?: string;
};

export const path: PathItem[] = [
  {
    period: '2026 – now',
    title: 'CTO',
    org: '2 Escape',
    detail: 'Responsible for all AI and software.',
  },
  {
    period: '2025 – 2026',
    title: 'Automations engineer',
    org: 'Proforto',
    detail: 'I improved processes in every department with software and AI.',
  },
  {
    period: '2024 – now',
    title: 'Co-founder',
    org: 'Elecho',
  },
  {
    period: '2023 – now',
    title: 'Freelance web developer',
    org: 'Webyx',
  },
  {
    period: '2024',
    title: 'Graduate intern, software engineering',
    org: 'Capgemini',
  },
  {
    period: '2022 – 2024',
    title: 'Delta excellence programme',
    org: 'Fontys ICT',
  },
  {
    period: '2022 – 2023',
    title: 'Software engineer',
    org: 'INDICIA',
  },
  {
    period: '2022',
    title: 'Software engineer',
    org: 'CARE Internet Services',
  },
  {
    period: '2020 – 2024',
    title: 'BSc ICT, software engineering',
    org: 'Fontys University of Applied Sciences',
  },
];

export const beforeSoftware =
  'Before software I studied law in Tilburg for a year (2016 to 2017) and social work at Fontys for another (2017 to 2018).';
