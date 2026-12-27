import resumeUrl from '../assets/Pranay-Sharma-Resume.pdf?url';
import { Contact, Profiles } from '../features/career-map/Contact';
import portrait from '../assets/images/pranay.jpg';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import {
  ArrowLeft,
  Bug,
  FileText,
  Cloud,
  Grip,
  Maximize,
  Minus,
  Play,
  Plus,
  Workflow,
} from 'lucide-react';
import { branches, profile, type Flow } from '../features/career-map/branches';

import { Tour, stops, type TourState } from '../features/career-map/Tour';
import { Architecture, FlowContent } from '../features/career-map/FlowContent';
import '../styles/career-map.css';

export default function Home() {
  const [params, setParams] = useSearchParams();
  const selected = [profile, ...branches].find(
    branch => branch.name === params.get('flow')
  );
  const [zoom, setZoom] = useState(100);
  const [tour, setTour] = useState<TourState | null>(null);
  const debug = useRef<HTMLDialogElement>(null);
  const history = useRef<string[]>([]);
  const [entries, setEntries] = useState<string[]>([]);
  const architecture = useRef<HTMLDialogElement>(null);
  const [hint, setHint] = useState<'welcome' | 'idle' | 'dismissed'>(
    selected ? 'idle' : 'welcome'
  );
  useEffect(() => {
    if (hint !== 'welcome') return;
    const timer = window.setTimeout(() => setHint('idle'), 5000);
    return () => window.clearTimeout(timer);
  }, [hint]);
  const run = useRef<HTMLButtonElement>(null);
  const stop = tour && !selected ? stops[tour.index] : undefined;
  const active = stop && (stop.flow?.name ?? 'Contact');
  const detail = selected ?? (tour?.detail ? stop?.flow : undefined);
  useEffect(() => {
    const entry = selected
      ? 'Opened · ' + selected.name
      : tour
        ? [tour.paused ? 'Paused' : detail ? 'Subflow' : 'Tour', active].join(
            ' · '
          )
        : 'Career map';
    if (history.current[history.current.length - 1] !== entry)
      history.current = [...history.current.slice(-39), entry];
  }, [selected, tour, detail, active]);
  function exitTour() {
    setTour(null);
    requestAnimationFrame(() => run.current?.focus());
  }
  useEffect(() => {
    const stop = () => setTour(null);
    window.addEventListener('popstate', stop);
    return () => window.removeEventListener('popstate', stop);
  }, []);
  useEffect(() => {
    if (active)
      canvas.current
        ?.querySelector(detail ? '.diagram h2' : '[data-highlight]')
        ?.scrollIntoView({
          block: detail ? 'start' : 'nearest',
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
            .matches
            ? 'instant'
            : 'smooth',
        });
  }, [active, detail]);
  const canvas = useRef<HTMLElement>(null);
  useEffect(() => {
    if (selected) canvas.current?.focus({ preventScroll: true });
  }, [selected]);

  function open(branch?: Flow) {
    setTour(null);
    const next = new URLSearchParams(params);
    if (branch) next.set('flow', branch.name);
    else next.delete('flow');
    setParams(next);
    setZoom(100);
    canvas.current?.focus({ preventScroll: true });
    canvas.current?.scrollIntoView({ block: 'nearest' });
  }

  return (
    <div
      className="career"
      onKeyDown={event => {
        if (
          event.key === 'Escape' &&
          !architecture.current?.open &&
          !debug.current?.open
        ) {
          if (tour) exitTour();
          else if (selected) open();
          else setHint('dismissed');
        }
      }}
    >
      <header className="flex items-center gap-4 bg-white px-5 shadow-sm relative z-10">
        <button
          className="flex items-center gap-3 font-bold"
          onClick={() => open()}
          aria-label="Career map home"
        >
          <Grip size={26} />
          <span className="relative grid place-items-center text-white text-xs">
            <Cloud fill="#009de0" stroke="none" size={58} />
            <span className="absolute pt-1">PS</span>
          </span>
          <span className="border-l border-slate-300 pl-4">Career Map</span>
        </button>
        <nav
          aria-label="Portfolio"
          className="hidden md:flex mx-auto h-full gap-6"
        >
          <button
            aria-current={!selected ? 'page' : undefined}
            onClick={() => open()}
          >
            Home
          </button>
          {branches.map(b => (
            <button
              key={b.name}
              aria-current={selected === b ? 'page' : undefined}
              onClick={() => open(b)}
            >
              {b.name}
            </button>
          ))}
        </nav>
        <button
          className="ml-auto rounded-full bg-blue-600 text-white size-9 text-sm font-bold"
          aria-label="About Pranay"
          onClick={() => open(profile)}
        >
          <img
            src={portrait}
            alt=""
            className="size-full rounded-full object-cover"
          />
        </button>
      </header>
      <main>
        <section
          ref={canvas}
          tabIndex={-1}
          aria-label="Career map"
          data-tour={tour ? (tour.paused ? 'paused' : 'running') : undefined}
          className="canvas relative flex flex-col min-w-0"
        >
          {tour && !selected ? (
            <Tour state={tour} change={setTour} exit={exitTour} />
          ) : (
            <div className="toolbar flex items-center gap-3 flex-wrap">
              <Workflow
                className="bg-blue-600 text-white rounded-md p-1.5"
                size={32}
              />
              <strong>Flow Builder</strong>
              <button
                onClick={() => open()}
                className="border-l pl-3 border-slate-300 hover:underline"
              >
                Career Map Flow
              </button>
              {selected && <span>/ {selected.name}</span>}
              <span className="rounded-full bg-green-100 text-green-900 px-3 py-1 text-xs font-semibold">
                Active
              </span>
              {!selected && (
                <span
                  className="run-guide"
                  data-hint={hint}
                  onMouseEnter={() => setHint('idle')}
                  onBlur={() => setHint('idle')}
                >
                  <button
                    ref={run}
                    aria-describedby="run-guide-text"
                    className="tour-primary"
                    onClick={() => {
                      setZoom(100);
                      setHint('dismissed');
                      setTour({ index: 0, paused: false });
                    }}
                  >
                    <Play size={15} fill="currentColor" />
                    Run My Flow
                  </button>
                  <span role="tooltip" id="run-guide-text">
                    Take a guided tour of my portfolio
                  </span>
                </span>
              )}
              <button
                className="flex items-center gap-1 text-blue-800 font-semibold text-sm"
                onClick={() => {
                  setEntries(history.current);
                  debug.current?.showModal();
                }}
              >
                <Bug size={16} />
                Debug
              </button>
            </div>
          )}
          <dialog
            className="architecture debug"
            aria-label="Debug details"
            ref={debug}
          >
            <div className="flex justify-between mb-3">
              <strong>Debug details</strong>
              <form method="dialog">
                <button className="text-blue-700">Close</button>
              </form>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Local portfolio activity · Last 40 events · Clears on refresh
            </p>
            <ol className="space-y-2">
              {entries.map((entry, i) => (
                <li className="bg-white p-3 rounded-lg" key={i}>
                  <span className="text-blue-700 mr-3">{i + 1}</span>
                  {entry}
                </li>
              ))}
            </ol>
          </dialog>
          <div className="viewport">
            <div
              className="diagram"
              aria-live="polite"
              style={{ width: zoom + '%' }}
              key={detail?.name ?? 'home'}
            >
              {detail ? (
                <Detail branch={detail} back={tour ? exitTour : () => open()} />
              ) : (
                <Overview open={open} active={active} />
              )}
            </div>
          </div>
          {!tour && (
            <>
              <button
                className="signature"
                onClick={() => architecture.current?.showModal()}
              >
                <Cloud size={17} /> Built for Salesforce Experience Cloud ·
                React <span aria-hidden="true">↗</span>
              </button>
              <dialog
                className="architecture flow-content"
                aria-label="Portfolio architecture"
                ref={architecture}
              >
                <div className="flex justify-between items-center mb-5">
                  <h2 className="font-bold text-xl">Portfolio architecture</h2>
                  <form method="dialog">
                    <button className="text-blue-700">Close</button>
                  </form>
                </div>
                <Architecture />
              </dialog>
            </>
          )}
          <div className="controls flex flex-col bg-white rounded-xl border border-slate-300 shadow-sm">
            <button
              aria-label="Zoom in"
              disabled={zoom >= 150}
              onClick={() => setZoom(zoom + 10)}
            >
              <Plus />
            </button>
            <button aria-label="Reset zoom" onClick={() => setZoom(100)}>
              {zoom}%
            </button>
            <button
              aria-label="Zoom out"
              disabled={zoom <= 80}
              onClick={() => setZoom(zoom - 10)}
            >
              <Minus />
            </button>
            <button
              aria-label="Toggle fullscreen"
              onClick={() =>
                document.fullscreenElement
                  ? document.exitFullscreen()
                  : canvas.current?.requestFullscreen?.()
              }
            >
              <Maximize size={18} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

function Overview({
  open,
  active,
}: {
  open: (branch: Flow) => void;
  active?: string;
}) {
  return (
    <>
      <div
        className="node identity"
        data-highlight={active === profile.name || undefined}
      >
        <div className="flex flex-col items-center gap-6 md:gap-7">
          <button
            className="portrait"
            aria-label="About Me"
            onClick={() => open(profile)}
          >
            <img
              src={portrait}
              alt="Pranay Sharma"
              className="size-full rounded-full object-cover"
            />
            <span className="profile-play" aria-hidden="true">
              <Play fill="white" size={16} />
              <span>About Me</span>
            </span>
          </button>
          <Profiles iconOnly />
        </div>
        <div className="intro">
          <span className="text-green-700 uppercase tracking-wider text-sm">
            Start
          </span>
          <h1 className="tracking-tight">Pranay Sharma</h1>
          <p className="role">Salesforce Developer</p>
          <p className="mt-1 text-sm text-slate-600 font-medium">
            AASE at Accenture · Jaipur
          </p>
          <div className="flex flex-wrap gap-2 mt-2 text-xs text-blue-900">
            <span className="rounded-full bg-blue-50 px-2 py-1">
              1x Certified
            </span>
            <span className="rounded-full bg-teal-50 px-2 py-1 text-teal-800">
              Mountaineer
            </span>
          </div>
          <div className="actions flex gap-3 mt-4">
            <a
              className="resume"
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open résumé PDF in a new tab"
            >
              <FileText size={16} /> View Resume
            </a>
            <Contact highlight={active === 'Contact'} />
          </div>
        </div>
      </div>
      <div className="stem" />
      <div className="node flex items-center gap-5">
        <span className="rotate-45 bg-orange-500 p-2 rounded-lg">
          <Workflow className="-rotate-45 text-white" />
        </span>
        Explore my work
      </div>
      <div className="fork" />
      <div className="choices grid grid-cols-2 md:grid-cols-4 w-full">
        {branches.map(({ name, icon: Icon, color }, i) => (
          <div
            key={name}
            className="branch"
            data-playing={active === name || undefined}
          >
            <button
              data-highlight={active === name || undefined}
              className="node flex flex-col items-center justify-center gap-3 w-full"
              onClick={() => open(branches[i])}
            >
              <span className="badge" style={{ backgroundColor: color }}>
                <Icon size="62%" />
              </span>
              {name}
              <Plus size={24} className="rounded-full border p-0.5" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

function Detail({ branch, back }: { branch: Flow; back: () => void }) {
  const Icon = branch.icon;
  return (
    <>
      <button
        onClick={back}
        className="flex items-center gap-2 mb-5 text-blue-700"
      >
        <ArrowLeft size={18} />
        Pranay Sharma · Career map
      </button>
      <h2 className="node flex items-center gap-3">
        <Icon color={branch.color} />
        {branch.name}
      </h2>
      <div className="stem" />
      <div className="flow-content w-full max-w-3xl">
        <FlowContent branch={branch} />
      </div>
    </>
  );
}
