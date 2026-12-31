import { useState } from 'react';
import {
  CalendarDays,
  Headset,
  UserRound,
  FolderOpen,
  CheckCircle2,
  BriefcaseBusiness,
  Layers,
  Workflow,
} from 'lucide-react';
import { SiAccenture } from 'react-icons/si';
import untangle from '../../assets/images/untangle.png';
import geeks from '../../assets/images/geeks2connect.png';
import { journey } from './branches';
import { projects } from './projectCatalog';
import { Listing } from './Projects';
import { byName } from './skillCatalog';

const jobs = journey.filter(j => j.kind === 'Employment').reverse();
type Company = (typeof jobs)[number]['title'];
const logos = {
  Accenture: <SiAccenture size={29} color="#9800db" />,
  'Untangle IT': <img src={untangle} alt="" width={34} />,
  Geeks2Connect: <img src={geeks} alt="" width={34} />,
};
const work = {
  Responsibilities: [
    'Develop Lightning Web Components, Apex classes and triggers.',
    'Administer Salesforce and automate business processes with Flow.',
    'Integrate Salesforce with external systems through REST APIs.',
  ],
  Contributions: [
    'Connected Google Forms to Salesforce to create franchise registrations and service requests.',
    'Built inventory dashboards and order screens for warehouse teams.',
    'Automated stock reconciliation with Batch Apex and background updates with Queueable Apex.',
  ],
};
const technologies = [
  'Sales Cloud',
  'Service Cloud',
  'LWC',
  'Apex',
  'Salesforce Flow',
  'REST API',
];
const panel = 'overflow-hidden rounded-lg border border-slate-200 bg-white';
const heading = 'bg-slate-50 px-4 py-3 text-base font-bold';
export function Experience({ pause }: { pause?: () => void }) {
  const [company, select] = useState<Company>('Accenture');
  const [tab, setTab] = useState<keyof typeof work>('Responsibilities');
  const job = jobs.find(j => j.title === company)!;
  const related = projects.filter(p => p.company === company);
  const detailed = company === 'Geeks2Connect';
  function choose(name: Company) {
    select(name);
    setTab('Responsibilities');
    pause?.();
  }
  return (
    <article
      aria-label="Experience Console"
      className="@container rounded-2xl border border-slate-300 bg-white text-left text-sm font-normal text-[#032d60] shadow-md"
    >
      <div className="flex flex-wrap items-center gap-x-5 border-b border-slate-200 px-3">
        <h3 className="flex items-center gap-3 py-4 pl-1 text-xl font-bold">
          <span className="rounded-lg bg-blue-600 p-2 text-white">
            <Headset size={21} />
          </span>
          Experience Console
        </h3>
        <div
          role="group"
          aria-label="Company workspaces"
          className="flex w-full self-end @[760px]:w-auto"
        >
          {jobs.map(j => (
            <button
              key={j.title}
              aria-pressed={company === j.title}
              onClick={() => choose(j.title)}
              className="grow rounded-t-md border-t-[3px] border-transparent px-1 py-3 text-xs font-semibold hover:bg-blue-50 aria-pressed:border-blue-600 aria-pressed:bg-blue-50 aria-pressed:text-blue-700 @[500px]:px-5 @[500px]:text-sm"
            >
              {j.title}
            </button>
          ))}
        </div>
      </div>
      <div className="grid items-start gap-4 p-3 @[680px]:grid-cols-[1fr_240px] @[980px]:grid-cols-[24%_1fr_27%] @[980px]:p-5">
        <div className={panel + ' hidden @[980px]:block'}>
          <h4 className={heading}>Companies</h4>
          <ol>
            {jobs.map(j => (
              <li key={j.title}>
                <button
                  className="flex w-full items-center gap-3 border-l-4 border-transparent px-3 py-5 text-left hover:bg-slate-50 aria-pressed:border-blue-600 aria-pressed:bg-blue-50"
                  aria-pressed={company === j.title}
                  onClick={() => choose(j.title)}
                >
                  <span className="grid size-9 shrink-0 place-items-center">
                    {logos[j.title]}
                  </span>
                  <span>
                    <strong className="block text-base">{j.title}</strong>
                    {j.role}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <section className={panel} aria-label="Employment record">
          <div className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-slate-50 p-4">
            <span className="grid size-12 place-items-center rounded-lg bg-white shadow-sm">
              {logos[company]}
            </span>
            <div>
              Company<h4 className="text-xl font-bold">{company}</h4>
            </div>
            {company === 'Accenture' && (
              <span className="ml-auto rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-800">
                Current
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-3 border-b border-slate-200 p-4 font-medium">
            <span className="flex items-center gap-2">
              <UserRound size={16} />
              {job.role}
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays size={16} />
              {job.date}
            </span>
          </div>
          {detailed ? (
            <>
              <div className="flex gap-4 border-b border-slate-200 px-3">
                {(['Responsibilities', 'Contributions'] as const).map(t => (
                  <button
                    key={t}
                    aria-pressed={tab === t}
                    className="border-b-[3px] border-transparent py-3 font-semibold aria-pressed:border-blue-600 aria-pressed:text-blue-700"
                    onClick={() => {
                      setTab(t);
                      pause?.();
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {work[tab].map(line => (
                <div
                  key={line}
                  className="flex items-start gap-3 border-b border-slate-100 p-4 leading-relaxed"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  {line}
                </div>
              ))}
            </>
          ) : (
            <div className="p-5">
              <h5 className="flex items-center gap-2 text-base font-semibold">
                <BriefcaseBusiness size={18} />
                Role overview
              </h5>
              <p>{job.description}</p>
            </div>
          )}
        </section>
        <div className="space-y-4">
          <section className={panel}>
            <h4 className={heading}>
              {company === 'Accenture' ? 'Areas of focus' : 'Technologies'}
            </h4>
            {(detailed
              ? technologies
              : company === 'Accenture'
                ? [
                    'Software engineering',
                    'Cloud technologies',
                    'AI-assisted development',
                  ]
                : ['LWC', 'Apex', 'Claude Code']
            ).map(name => {
              const Icon =
                byName.get(name)?.icon ??
                (name === 'Salesforce Flow' ? Workflow : Layers);
              return (
                <div
                  key={name}
                  className="flex items-center gap-3 border-t border-slate-100 px-4 py-3"
                >
                  <Icon size={18} className="shrink-0 text-blue-600" />
                  {name}
                </div>
              );
            })}
          </section>
          <section className={panel}>
            <h4 className={heading}>Related projects</h4>
            {related.length ? (
              related.map(p => <Listing key={p.title} project={p} compact />)
            ) : (
              <div className="grid justify-items-center gap-2 p-5 text-slate-600">
                <FolderOpen className="text-blue-600" size={29} />
                No linked projects
              </div>
            )}
          </section>
        </div>
      </div>
    </article>
  );
}
