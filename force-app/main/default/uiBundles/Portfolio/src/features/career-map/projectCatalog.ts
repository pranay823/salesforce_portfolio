import { Store, Boxes, type LucideIcon } from 'lucide-react';

export type Project = {
  title: string;
  icon: LucideIcon;
  color: string;
  dates: string;
  company?: string;
  role: string;
  category: string;
  summary: string;
  technologies: string[];
  contributions: string[];
  demoUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    title: 'Franchise Service Management System',
    icon: Store,
    color: 'from-blue-500 to-blue-800',
    dates: 'Jul 2025 – Oct 2025',
    company: 'Geeks2Connect',
    role: 'Salesforce Developer',
    category: 'Service Cloud',
    summary:
      'Franchise owners and support teams can track onboarding, service requests and compliance inspections across outlets.',
    technologies: ['Service Cloud', 'LWC', 'Apex', 'REST API'],
    contributions: [
      'Built screen flows for franchise onboarding and record-triggered flows to assign service requests.',
      'Configured Service Cloud cases to track complaints, escalations and resolutions. Set up role-based access for franchise teams.',
      'Connected Google Forms to Salesforce through REST APIs and Named Credentials to create registrations and service requests.',
      'Created reports and dashboards to monitor franchise performance.',
    ],
  },
  {
    title: 'Inventory & Order Processing Management System',
    icon: Boxes,
    color: 'from-teal-500 to-cyan-800',
    dates: 'May 2025 – Jun 2025',
    company: 'Geeks2Connect',
    role: 'Salesforce Developer',
    category: 'Inventory',
    summary:
      'Warehouse teams can check stock, place orders and track approvals in a single Salesforce application.',
    technologies: ['LWC', 'Apex', 'Asynchronous Apex', 'REST API'],
    contributions: [
      'Designed the data model for products, warehouses, inventory and orders. Built Lightning Web Components for stock dashboards and order entry.',
      'Used Apex triggers to validate order quantities and update stock. Automated order approvals with record-triggered flows.',
      'Scheduled stock reconciliation with Batch Apex and used Queueable Apex for background updates.',
      'Exposed a custom REST API for product and stock updates from procurement systems.',
    ],
  },
];
