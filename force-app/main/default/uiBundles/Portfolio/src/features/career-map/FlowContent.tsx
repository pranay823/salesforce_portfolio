import { Experience } from './Experience';
import { Projects } from './Projects';
import { Journey } from './Journey';
import { Profiles, links } from './Contact';
import badge from '../../assets/images/agentforce-specialist.png';
import portrait from '../../assets/images/pranay.jpg';
import { portfolioRoute } from './chatNavigation';
import { useSearchParams } from 'react-router';
import {
  ExternalLink,
  Mountain,
  ArrowRight,
  Blocks,
  Package,
  Cloud,
} from 'lucide-react';
import { profile, type Flow } from './branches';

import { Skills } from './Skills';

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

export function FlowContent({
  branch,
  pause,
}: {
  branch: Flow;
  pause?: () => void;
}) {
  switch (branch.name) {
    case 'About me': {
      return <About pause={pause} />;
    }
    case 'Skills':
      return <Skills pause={pause} />;
    case 'Projects':
      return <Projects pause={pause} />;
    case 'Certifications':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {branch.steps.map(([title, body], i) => (
            <article
              key={title}
              className="node flex flex-col items-center text-center"
            >
              {i === 0 ? (
                <img className="h-32 w-auto" src={badge} alt="" />
              ) : (
                <div
                  className="h-32 grid place-items-center"
                  aria-hidden="true"
                >
                  <div className="rounded-full bg-gradient-to-b from-sky-100 to-teal-50 p-5 text-teal-700">
                    <Mountain size={56} strokeWidth={1.6} />
                  </div>
                </div>
              )}
              <h3 className="text-balance mt-2">{title}</h3>
              <p className="mb-5">{body}</p>
              <a
                href={
                  i === 0
                    ? 'https://trailhead.salesforce.com/en/credentials/verification/'
                    : links.Trailblazer
                }
                className="mt-auto flex items-center justify-center gap-2 border-t border-slate-200 w-full pt-4 text-blue-700 hover:underline text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                {i === 0 ? 'Verify certification' : 'View Trailblazer profile'}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      );
    case 'Experience':
      return <Experience pause={pause} />;
  }
}

function About({ pause }: { pause?: () => void }) {
  const [params, setParams] = useSearchParams();
  const tab = portfolioRoute(params.get('flow')) === 'MyJourney' ? 'My Journey' : 'Overview';
  const [first, second] = profile.steps;
  return (
    <article
      className={
        tab === 'Overview' ? 'node max-w-xl mx-auto' : 'node journey-card'
      }
    >
      {tab === 'Overview' && (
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
      )}
      <div
        role="group"
        aria-label="Profile sections"
        className="flex gap-5 border-b border-slate-200 mb-5"
      >
        {(['Overview', 'My Journey'] as const).map(label => (
          <button
            key={label}
            className="text-sm pb-2 border-b-2 border-transparent aria-pressed:border-blue-600 aria-pressed:text-blue-700"
            aria-pressed={tab === label}
            onClick={() => {
              if (label === 'My Journey') pause?.();
              const next = new URLSearchParams(params);
              next.set('flow', label === 'My Journey' ? 'MyJourney' : profile.name);
              setParams(next, { replace: true });
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === 'My Journey' ? (
        <Journey />
      ) : (
        <>
          <div className="space-y-3">
            <p>{first[1]}</p>
            <p>{first[2]}</p>
            <p>
              {first[3]} <strong>{first[4]}</strong> {first[5]}
            </p>
          </div>
          <h3 className="mt-4">{second[0]}</h3>
          <p>{second[1]}</p>
        </>
      )}
      <Profiles />
    </article>
  );
}
