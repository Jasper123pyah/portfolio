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
  lead: 'I lead AI and software at 2 Escape, a growth partner for luxury brands in home & interior and real estate.',
  body: (age: number) => [
    'Branding, content, marketing and sales all run through one system there. That system is my job: the agents, the integrations, the dashboards, and the tools the team works in every day.',
    'One example. Every morning at nine, an agent reads our partners’ marketing and sales data and tells the team where the opportunities are and where to adjust: cost per lead, ad spend, lead follow-up, showroom appointments, no-shows and sales.',
    `I’m ${age}, pragmatic and curious, and at my best in fast-moving places where I can own the whole thing. Outside work it’s chess, the gym, games, and finding new places to eat.`,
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
      'A medical platform where company doctors, insurance physicians and case managers share and discuss patient cases safely. .NET backend, React frontend, ISO 27001 certified in 2026.',
    image: perspex,
    links: [{ label: 'perspex.health', href: 'https://perspex.health' }],
  },
  {
    slug: 'claudia',
    name: 'Claudia',
    role: 'AI & automation, Proforto',
    description:
      'A Mac Mini running OpenClaw with a crew of agents behind Proforto’s departments. Some write and test software in loops, some support performance marketing, some help finance with reconciliation and bookings.',
    links: [],
  },
  {
    slug: 'elecho',
    name: 'Elecho',
    role: 'Co-founder',
    description:
      'AI employees that run around the clock and take over repetitive processes for Dutch e-commerce, retail and wholesale. I also designed and built the site, in Next.js.',
    image: elecho,
    links: [{ label: 'elecho.io', href: 'https://elecho.io' }],
  },
  {
    slug: 'glow',
    name: 'Glow 2023',
    role: 'Lead frontend developer & scrum master',
    description:
      'An installation for Eindhoven’s light festival where visitors made one collaborative artwork together, generated with Stable Diffusion. Built with a team at Fontys ICT.',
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
      'Sites for small businesses, from first sketch to deployment.',
    image: websites,
    links: [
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
    detail: 'Software and AI to improve processes across every department.',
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
  'Before software: a year of law in Tilburg (2016 – 2017) and a year of social work at Fontys (2017 – 2018).';
