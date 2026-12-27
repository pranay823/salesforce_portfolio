import { Award, BriefcaseBusiness, CodeXml, Layers } from 'lucide-react';

// Keep the visual order and the navigation order identical.
export const branches = [
  {
    name: 'Skills',
    icon: CodeXml,
    color: '#7735d5',
    steps: [
      [
        'React',
        'Reusable components render the career map and each detail view.',
      ],
      [
        'TypeScript',
        'Typed branch data keeps the cards and navigation in sync.',
      ],
      [
        'Tailwind CSS',
        'Responsive utilities adapt the layout to smaller screens.',
      ],
    ],
  },
  {
    name: 'Certifications',
    icon: Award,
    color: '#d58200',
    steps: [
      ['Salesforce certification', '1 certification earned.'],
      ['Trailhead · Mountaineer', '36 badges · 35,825 points · 0 superbadges'],
    ],
  },
  {
    name: 'Projects',
    icon: Layers,
    color: '#0668d9',
    steps: [
      ['Career Map', 'A portfolio inspired by Salesforce Flow Builder.'],
      [
        'Build',
        'React and Vite package the interface as a Salesforce UI Bundle.',
      ],
      [
        'Explore',
        'Choose a branch to open its steps without leaving the homepage.',
      ],
    ],
  },
  {
    name: 'Experience',
    icon: BriefcaseBusiness,
    color: '#de316e',
    steps: [
      ['Accenture', 'AASE · Salesforce development'],
      ['Total experience', '1.3 years · Based in Jaipur'],
    ],
  },
] as const;

export type Branch = (typeof branches)[number];

export const profile = {
  name: 'About me',
  icon: CodeXml,
  color: '#13714c',
  steps: [
    [
      'Pranay Sharma',
      'I’m a Salesforce developer based in Jaipur. I work as an AASE at Accenture and have 1.3 years of professional experience. On Trailhead, I’ve earned 36 badges and reached Mountaineer rank.',
    ],
    [
      'Behind this portfolio',
      'I built this interactive career map with React and TypeScript inside a Salesforce UI Bundle for Experience Cloud.',
    ],
  ],
} as const;

export type Flow = Branch | typeof profile;
