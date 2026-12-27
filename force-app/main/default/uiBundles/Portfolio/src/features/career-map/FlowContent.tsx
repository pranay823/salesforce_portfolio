import { Profiles, links } from './Contact';
import portrait from '../../assets/images/pranay.jpg';
import { useState } from 'react';
import {
  Award,
  Mountain,
  ArrowRight,
  Blocks,
  Package,
  Cloud,
} from 'lucide-react';
import { branches, type Flow } from './branches';

function Skills() {
  const skills = branches[0].steps;
  const [current, select] = useState(0);
  return (
    <article className="node text-center">
      <h3>Inside this portfolio</h3>
      <div className="skill-tree">
        {skills.map(([name], i) => (
          <button
            key={name}
            aria-pressed={current === i}
            onClick={() => select(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">{skills[current][1]}</p>
    </article>
  );
}

export function Architecture() {
  const layers = [
    {
      icon: Blocks,
      label: 'React + TypeScript',
      body: 'Components render the map and manage the guided tour.',
    },
    {
      icon: Package,
      label: 'Vite + UI Bundle',
      body: 'Vite bundles the app with the Salesforce UI Bundle plugin.',
    },
    {
      icon: Cloud,
      label: 'Experience Cloud',
      body: 'The bundle targets Experience Cloud and uses the site’s base path.',
    },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {layers.map(({ icon: Icon, label, body }, i) => (
        <article className="node relative" key={label}>
          <Icon className="text-blue-600 mb-3" />
          <h3>{label}</h3>
          <p>{body}</p>
          {i < 2 && (
            <ArrowRight className="hidden sm:block absolute top-1/2 -right-5 z-10 rounded-full bg-blue-600 text-white p-1" />
          )}
        </article>
      ))}
    </div>
  );
}

export function FlowContent({ branch }: { branch: Flow }) {
  const [first, second] = branch.steps;
  switch (branch.name) {
    case 'About me':
      return (
        <article className="node max-w-xl mx-auto">
          <div className="flex gap-4 items-center border-b border-slate-200 pb-4 mb-4">
            <img
              src={portrait}
              alt=""
              className="size-16 rounded-full ring-2 ring-blue-500"
            />
            <div>
              <h3>{first[0]}</h3>
              <p>Salesforce Developer</p>
            </div>
          </div>
          <p>{first[1]}</p>
          <h3 className="mt-4">{second[0]}</h3>
          <p>{second[1]}</p>
          <Profiles />
        </article>
      );
    case 'Skills':
      return <Skills />;
    case 'Projects':
      return (
        <>
          <h3 className="text-center mb-4 text-lg font-bold">
            Career Map · Solution architecture
          </h3>
          <Architecture />
        </>
      );
    case 'Certifications':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {branch.steps.map(([title, body], i) => (
            <article key={title} className="node text-center">
              {i ? (
                <Mountain className="text-teal-700 mx-auto mb-3" size={40} />
              ) : (
                <Award className="text-amber-600 mx-auto mb-3" size={40} />
              )}
              <h3>{title}</h3>
              <p>{body}</p>
              {i === 1 && (
                <a
                  href={links.Trailblazer}
                  className="inline-block mt-3 text-blue-700 hover:underline text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Trailblazer profile ↗
                </a>
              )}
            </article>
          ))}
        </div>
      );
    case 'Experience':
      return (
        <article className="node max-w-xl mx-auto">
          <ol className="border-l-2 border-pink-200 ml-2 space-y-6">
            {branch.steps.map(([title, body]) => (
              <li key={title} className="pl-6 relative">
                <span className="absolute size-4 -left-[9px] top-1 rounded-full bg-pink-600 ring-4 ring-pink-100" />
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </article>
      );
  }
}
