import { useState, useRef } from 'react';
import { ArrowRight, ExternalLink, Search, X, CodeXml } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import trail from '../../assets/images/trail.png';
import { byName } from './skillCatalog';
import { projects, type Project } from './projectCatalog';

const categories = ['All projects', ...new Set(projects.map(p => p.category))];

export function Listing({
  project: p,
  compact,
}: {
  project: Project;
  compact?: boolean;
}) {
  const [notice, setNotice] = useState(false);
  const demoStyle =
    'flex items-center gap-1.5 rounded-md bg-blue-700 px-3 py-2 text-white hover:bg-blue-800';
  const dialog = useRef<HTMLDialogElement>(null);
  const header = (
    <div className="flex items-center gap-4">
      <span
        className={
          'grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-sm ' +
          p.color
        }
      >
        <p.icon size={30} />
      </span>
      <h4 className="text-lg font-bold leading-tight">{p.title}</h4>
    </div>
  );
  const stack = (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
      {p.technologies.map(name => {
        const Icon = byName.get(name)?.icon ?? CodeXml;
        return (
          <li className="flex items-center gap-1.5" key={name}>
            <Icon size={17} className="text-blue-700" />
            {name}
          </li>
        );
      })}
    </ul>
  );
  return (
    <>
      {' '}
      {compact ? (
        <button
          className="flex w-full items-center gap-3 border-t border-slate-200 p-4 text-left text-sm font-medium text-blue-700 hover:bg-blue-50"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <p.icon size={19} className="shrink-0" />
          {p.title}
          <ArrowRight className="ml-auto shrink-0" size={15} />
        </button>
      ) : (
        <article className="flex flex-col gap-4 rounded-xl border border-slate-300 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          {header}
          <p className="grow">{p.summary}</p>
          {stack}
          <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4 text-sm font-semibold text-blue-700">
            {p.demoUrl ? (
              <a
                href={p.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={demoStyle}
              >
                Live Demo <ExternalLink size={15} />
              </a>
            ) : (
              <button
                className={demoStyle}
                aria-expanded={notice}
                onClick={() => setNotice(!notice)}
              >
                Live Demo <ExternalLink size={15} />
              </button>
            )}
            <button
              className="flex items-center gap-1 hover:underline"
              aria-haspopup="dialog"
              onClick={() => dialog.current?.showModal()}
            >
              Project Details <ArrowRight size={16} />
            </button>
            {p.githubUrl && (
              <a
                className="ml-auto"
                aria-label={'GitHub for ' + p.title}
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiGithub size={20} />
              </a>
            )}
          </div>
          {notice && (
            <div
              role="status"
              className="flex items-center justify-between gap-2 rounded-md bg-blue-50 p-3 text-sm"
            >
              Live demo is currently unavailable.
              <button
                aria-label="Dismiss message"
                onClick={() => setNotice(false)}
              >
                <X size={17} />
              </button>
            </div>
          )}
        </article>
      )}{' '}
      <dialog
        ref={dialog}
        aria-label={p.title}
        onKeyDown={e => {
          if (e.key === 'Escape') e.stopPropagation();
        }}
        className="m-auto w-[92vw] max-w-xl max-h-[85dvh] rounded-2xl bg-white p-6 text-[#032d60] shadow-xl backdrop:bg-slate-950/40"
      >
        <div className="flex items-start justify-between gap-3">
          {header}
          <button
            aria-label="Close details"
            onClick={() => dialog.current?.close()}
          >
            <X size={22} />
          </button>
        </div>
        <div className="my-5 text-sm font-semibold text-blue-800">
          {p.company && p.company + ' · '}
          {p.role} · {p.dates}
        </div>
        <p>{p.summary}</p>
        <h5 className="mt-5 mb-2 font-bold">My contributions</h5>
        <ul className="mb-5 list-disc space-y-2 pl-5 text-[15px] font-normal leading-relaxed text-slate-700 marker:text-blue-600">
          {p.contributions.map(line => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        {stack}
      </dialog>
    </>
  );
}
export function Projects({ pause }: { pause?: () => void }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(categories[0]);
  const results = projects.filter(
    p =>
      (filter === categories[0] || p.category === filter) &&
      [p.title, p.summary, p.category, ...p.technologies, ...p.contributions]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  );
  return (
    <section
      aria-label="ProjectExchange"
      onFocus={pause}
      onClick={pause}
      className="overflow-hidden rounded-2xl border border-blue-200 bg-white text-left font-normal text-[#032d60] shadow-md"
    >
      <div
        className="bg-cover bg-[center_64%] px-5 py-6 sm:px-9 sm:py-8"
        style={{
          backgroundImage:
            'linear-gradient(95deg,#def5ff 12%,#def5ffed 33%,transparent 78%), url(' +
            trail +
            ')',
        }}
      >
        <h3 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          ProjectExchange
        </h3>
        <label className="flex max-w-sm items-center gap-2 rounded-lg border border-slate-400 bg-white px-3 py-2 text-base focus-within:ring-2 focus-within:ring-blue-600">
          <Search size={19} />
          <input
            type="search"
            className="w-full min-w-0 outline-none"
            aria-label="Search projects"
            placeholder="Search projects"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-x-4 border-b border-slate-200 px-4 text-sm font-semibold sm:gap-x-8 sm:px-7">
        {categories.map(c => (
          <button
            key={c}
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className="border-b-[3px] border-transparent py-3 aria-pressed:border-blue-600 aria-pressed:text-blue-700"
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-2">
        {results.map(p => (
          <Listing key={p.title} project={p} />
        ))}
        {!results.length && (
          <div role="status" className="col-span-full py-6 text-center">
            No matching projects.{' '}
            <button
              className="text-blue-700 underline"
              onClick={() => {
                setQuery('');
                setFilter(categories[0]);
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
