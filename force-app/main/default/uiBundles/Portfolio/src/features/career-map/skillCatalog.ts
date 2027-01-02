import {
  ArrowLeftRight,
  Blocks,
  Bot,
  Braces,
  Cable,
  Cloud,
  CloudCog,
  CodeXml,
  Database,
  FileCode,
  Headphones,
  Import,
  Monitor,
  PanelsTopLeft,
  Network,
  Plug,
  Search,
  Server,
  Settings,
  ShoppingCart,
  Terminal,
  Users,
  Webhook,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  SiClaude,
  SiCplusplus,
  SiCss3,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGoogleforms,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiMulesoft,
  SiOpenai,
  SiPostman,
  SiReact,
  SiSalesforce,
  SiTailwindcss,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import type { IconType } from 'react-icons';

type SymbolIcon = LucideIcon | IconType;
type Definition = [
  name: string,
  icon: SymbolIcon,
  description: string,
  related: string[],
];
function group(name: string, icon: SymbolIcon, definitions: Definition[]) {
  return {
    name,
    icon,
    skills: definitions.map(([label, symbol, description, related]) => ({
      name: label,
      icon: symbol,
      description,
      related,
      category: name,
    })),
  };
}

export const groups = [
  group('Salesforce', SiSalesforce, [
    [
      'Administration',
      Settings,
      'Manage access, configure records and tailor page layouts for different teams.',
      ['Sales Cloud', 'Service Cloud', 'Data Loader'],
    ],
    [
      'Development',
      CodeXml,
      'Build custom Salesforce interfaces and server-side business logic.',
      ['LWC', 'Apex', 'SOQL'],
    ],
    [
      'Agentforce',
      Bot,
      'Design agents that use Salesforce data and actions to handle business tasks.',
      ['Development', 'Service Cloud', 'Integration'],
    ],
    [
      'Integration',
      Network,
      'Connect Salesforce records and processes with external applications.',
      ['Apex Callouts', 'REST API', 'Salesforce Connect'],
    ],
    [
      'OmniStudio',
      PanelsTopLeft,
      'Build guided forms with OmniScripts and display Salesforce data with FlexCards.',
      ['Development', 'Integration', 'Experience Cloud'],
    ],
    [
      'Salesforce Multi-Framework',
      Blocks,
      'Package a React application as a Salesforce UI Bundle for an Experience Cloud site.',
      ['React', 'Experience Cloud', 'JavaScript'],
    ],
  ]),
  group('Salesforce Clouds', Cloud, [
    [
      'Sales Cloud',
      CloudCog,
      'Manage leads, accounts and opportunities throughout the sales cycle.',
      ['Administration', 'Revenue Cloud'],
    ],
    [
      'Service Cloud',
      Headphones,
      'Organize support cases, assignments and escalations.',
      ['Administration', 'Agentforce'],
    ],
    [
      'Revenue Cloud',
      ShoppingCart,
      'Connect product configuration, pricing and quoting processes.',
      ['Sales Cloud', 'Integration'],
    ],
    [
      'Experience Cloud',
      Users,
      'Deliver sites and portals connected to Salesforce data.',
      ['Salesforce Multi-Framework', 'LWC'],
    ],
  ]),
  group('Integration', Cable, [
    [
      'Apex Callouts',
      ArrowLeftRight,
      'Send requests from Apex to external services and process responses.',
      ['Apex', 'REST API'],
    ],
    [
      'Salesforce Connect',
      Plug,
      'Access external records in Salesforce through external objects.',
      ['Integration', 'SOQL'],
    ],
    [
      'External Services',
      Network,
      'Make operations from external API definitions available as Salesforce actions.',
      ['REST API', 'Integration'],
    ],
    [
      'Google Forms Integration',
      SiGoogleforms,
      'Turn form submissions into Salesforce records.',
      ['REST API', 'Integration'],
    ],
    [
      'MuleSoft',
      SiMulesoft,
      'Connect applications and transform data across APIs.',
      ['REST API', 'SOAP API'],
    ],
  ]),
  group('Programming Languages', CodeXml, [
    [
      'C++',
      SiCplusplus,
      'Implement algorithms and work with data structures and memory management.',
      ['Java', 'JavaScript'],
    ],
    [
      'Java',
      FaJava,
      'Model application behavior using classes, interfaces and collections.',
      ['C++', 'Apex'],
    ],
    [
      'JavaScript',
      SiJavascript,
      'Handle browser events, update interfaces and work with asynchronous data.',
      ['React', 'LWC', 'HTML'],
    ],
  ]),
  group('Frontend Development', Monitor, [
    [
      'HTML',
      SiHtml5,
      'Structure web content using semantic elements and accessible forms.',
      ['CSS', 'JavaScript'],
    ],
    [
      'CSS',
      SiCss3,
      'Design responsive layouts and style interactive states.',
      ['HTML', 'Tailwind CSS'],
    ],
    [
      'LWC',
      Zap,
      'Build reusable Lightning Web Components that display and update Salesforce data.',
      ['JavaScript', 'HTML', 'CSS', 'Apex'],
    ],
    [
      'Visualforce',
      FileCode,
      'Create Salesforce pages with markup and controller logic.',
      ['Apex', 'HTML'],
    ],
    [
      'React',
      SiReact,
      'Pranay 360 uses React components to render the Flow and manage navigation.',
      ['JavaScript', 'Tailwind CSS', 'Salesforce Multi-Framework'],
    ],
    [
      'Tailwind CSS',
      SiTailwindcss,
      'Use utility classes to style responsive components across this portfolio.',
      ['CSS', 'React'],
    ],
  ]),
  group('Backend Development', Server, [
    [
      'Apex',
      Braces,
      'Implement business rules and data access on the Salesforce platform.',
      ['SOQL', 'Apex Triggers', 'Apex REST API'],
    ],
    [
      'Apex Triggers',
      Zap,
      'Run record-processing logic before or after database operations.',
      ['Apex', 'SOQL'],
    ],
    [
      'Asynchronous Apex',
      Workflow,
      'Move long-running work into queueable, batch or scheduled jobs.',
      ['Apex', 'Apex Callouts'],
    ],
  ]),
  group('Query Languages', Database, [
    [
      'SOQL',
      Database,
      'Retrieve Salesforce records using fields, filters and relationships.',
      ['Apex', 'Salesforce Inspector'],
    ],
    [
      'SOSL',
      Search,
      'Search text across multiple Salesforce objects in one operation.',
      ['Apex', 'SOQL'],
    ],
  ]),
  group('APIs', ArrowLeftRight, [
    [
      'REST API',
      Webhook,
      'Exchange data over HTTP using resource-oriented endpoints.',
      ['Postman', 'Apex Callouts', 'Apex REST API'],
    ],
    [
      'SOAP API',
      FileCode,
      'Exchange structured XML messages through contract-based web services.',
      ['MuleSoft', 'Apex Callouts'],
    ],
    [
      'Apex REST API',
      Braces,
      'Expose custom Salesforce business logic through REST endpoints.',
      ['Apex', 'REST API', 'Postman'],
    ],
  ]),
  group('Developer Tools', Wrench, [
    [
      'Jira',
      SiJira,
      'Track requirements, development tasks and defects.',
      ['GitHub', 'Git'],
    ],
    [
      'Postman',
      SiPostman,
      'Test API requests, inspect responses and organize collections.',
      ['REST API', 'Apex REST API'],
    ],
    [
      'Git',
      SiGit,
      'Track code changes, work on branches and review history.',
      ['GitHub', 'VS Code'],
    ],
    [
      'GitHub',
      SiGithub,
      'Host Git repositories and collaborate through pull requests.',
      ['Git', 'GitHub Copilot'],
    ],
    [
      'VS Code',
      VscVscode,
      'Edit components, navigate source files and run development tasks.',
      ['Git', 'GitHub Copilot'],
    ],
    [
      'Lightning Studio',
      Zap,
      'Inspect and edit Lightning component bundles.',
      ['LWC', 'JavaScript'],
    ],
    [
      'Salesforce Inspector',
      Search,
      'Inspect record metadata and run queries against Salesforce data.',
      ['SOQL', 'Administration'],
    ],
    [
      'Data Loader',
      Import,
      'Import, update and export Salesforce records in bulk.',
      ['Administration', 'Salesforce Inspector'],
    ],
  ]),
  group('AI-Assisted Development', Bot, [
    [
      'Claude Code',
      SiClaude,
      'Explore a repository and plan, implement and review changes with a coding assistant.',
      ['OpenAI Codex', 'Git'],
    ],
    [
      'OpenAI Codex',
      Terminal,
      'Work across project files and validate changes with builds and tests.',
      ['Claude Code', 'GitHub'],
    ],
    [
      'ChatGPT',
      SiOpenai,
      'Clarify requirements, compare design approaches and refine technical explanations.',
      ['OpenAI Codex', 'Claude Code'],
    ],
    [
      'GitHub Copilot',
      SiGithubcopilot,
      'Get contextual coding suggestions and explanations in the editor.',
      ['VS Code', 'GitHub'],
    ],
  ]),
];
export const skills = groups.flatMap(group => group.skills);
export const byName = new Map(skills.map(skill => [skill.name, skill]));
