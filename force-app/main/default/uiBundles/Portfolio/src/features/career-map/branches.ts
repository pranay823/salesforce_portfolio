import { projects } from './projectCatalog';
import { Award, BriefcaseBusiness, CodeXml, Layers } from 'lucide-react';

export const journey = [
  {
    kind: 'Education',
    date: '2021 – 2025',
    title: 'Bachelor of Technology in Computer Science',
    role: 'Poornima Institute of Engineering and Technology',
    description:
      'I completed my engineering degree at Poornima Institute of Engineering and Technology in 2025 with a CGPA of 9.14.',
  },
  {
    kind: 'Employment',
    date: 'Dec 2024 – Nov 2025',
    title: 'Geeks2Connect',
    role: 'Salesforce Developer',
    description:
      'I started my career building enterprise applications, automating business processes and integrating APIs.',
  },
  {
    kind: 'Employment',
    date: '5 Jan – 31 Mar 2026',
    title: 'Untangle IT',
    role: 'Salesforce Developer',
    description:
      'I worked on several Salesforce projects at Untangle IT. I learned to use AI tools such as Claude Code to develop Lightning Web Components and Apex classes. I also learned how teams deploy changes between Salesforce environments.',
  },
  {
    kind: 'Training',
    date: 'Jun – Dec 2026',
    title: 'Accenture',
    role: 'Pre-onboarding training',
    description:
      'I began training with Accenture in June ahead of my official onboarding in December.',
  },
  {
    kind: 'Employment',
    date: '11 Dec 2026 – Present',
    title: 'Accenture',
    role: 'AASE',
    description:
      'I joined Accenture as an AASE. I continue to explore software engineering, cloud technologies and AI-assisted development.',
  },
] as const;

// Keep the visual order and the navigation order identical.
export const branches = [
  {
    name: 'Skills',
    icon: CodeXml,
    color: '#7735d5',
    steps: [
      [
        'Schema Builder',
        'Explore skills by category and follow relationships between technologies.',
      ],
    ],
  },
  {
    name: 'Certifications',
    icon: Award,
    color: '#d58200',
    steps: [
      ['Salesforce Certified Agentforce Specialist', 'Issued November 2025'],
      ['Trailhead · Mountaineer', '36 badges · 35,825 points · 0 superbadges'],
    ],
  },
  {
    name: 'Projects',
    icon: Layers,
    color: '#0668d9',
    steps: projects.map(p => [p.title, p.summary]),
  },
  {
    name: 'Experience',
    icon: BriefcaseBusiness,
    color: '#de316e',
    steps: journey
      .filter(item => item.kind === 'Employment')
      .reverse()
      .map(item => [item.title, item.role + ' · ' + item.date] as const),
  },
] as const;

export type Branch = (typeof branches)[number];

export const profile = {
  name: 'About me',
  icon: CodeXml,
  color: '#13714c',
  steps: [
    [
      "Hi, I'm Pranay Sharma 👋",
      "I'm a Computer Science graduate and software developer based in Jaipur, India, currently working as an AASE at Accenture.",
      'With 1.3 years of professional experience, my technical expertise spans application development, Salesforce, business process automation, API integrations and AI-assisted software development.',
      'I combine traditional software engineering knowledge with modern AI-powered development workflows to transform ideas into functional applications. I have hands-on experience using',
      'Claude Code and other AI development tools',
      'to accelerate development, explore implementation approaches and build applications across different technologies.',
    ],
    [
      'Behind this portfolio',
      'I built Pranay 360 with React and TypeScript inside a Salesforce UI Bundle for Experience Cloud.',
    ],
  ],
} as const;

export type Flow = Branch | typeof profile;
