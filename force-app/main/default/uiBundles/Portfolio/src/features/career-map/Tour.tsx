import { useEffect, useRef } from 'react';
import { Pause, Play, RotateCcw, X } from 'lucide-react';
import { branches, profile } from './branches';

export const stops = [
  {
    flow: profile,
    text: 'I’m Pranay, a Salesforce developer. Let me show you around Pranay 360.',
  },
  {
    flow: branches[0],
    text: 'Choose an object to explore its skills, then follow the connectors to related categories.',
  },
  {
    flow: branches[1],
    text: 'I earned my Salesforce Certified Agentforce Specialist credential in November 2025. On Trailhead, I’ve reached Mountaineer rank with 35,825 points.',
  },
  {
    flow: branches[2],
    text: 'Explore my Salesforce projects for franchise services and inventory management. Open Project Details to see what I built.',
  },
  {
    flow: branches[3],
    text: 'I work as an AASE at Accenture and have 1.3 years of professional experience. I’m based in Jaipur.',
  },
  {
    flow: undefined,
    text: 'Thanks for exploring my work. Select Contact to email or call me, or connect with me on LinkedIn.',
  },
];

export type TourState = { index: number; paused: boolean; detail?: boolean };

export function Tour({
  state,
  change,
  exit,
}: {
  state: TourState;
  change: (value: TourState) => void;
  exit: () => void;
}) {
  const { index, paused, detail } = state;
  const last = index === stops.length - 1;
  const stop = stops[index];
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (paused || last) return;
    // Preview the highlighted branch before revealing its full content.
    const words = stop.flow?.steps.flat().join(' ').split(/\s+/).length ?? 0;
    const readingTime = Math.min(16000, Math.max(7500, words * 330));
    const timer = window.setTimeout(
      () =>
        change(
          detail
            ? { index: index + 1, paused: false }
            : { index, paused: false, detail: true }
        ),
      detail ? readingTime : 1400
    );
    return () => window.clearTimeout(timer);
  }, [index, paused, detail, last, change, stop]);
  function jump(to: number) {
    change({ index: to, paused, detail: paused && to < stops.length - 1 });
  }
  return (
    <div
      ref={panel}
      className="tour"
      role="region"
      aria-label="Guided tour"
      tabIndex={-1}
    >
      <div aria-live="polite" aria-atomic="true">
        <strong className="text-blue-800">
          {index + 1} / {stops.length} · {stop.flow?.name ?? 'Contact'} ·{' '}
          {last ? 'Complete' : paused ? 'Paused' : 'Running'}
        </strong>
        <p>{stop.text}</p>
        <ol className="tour-path" aria-label="Tour progress">
          {[
            'About',
            'Skills',
            'Certs',
            'Projects',
            'Experience',
            'Contact',
          ].map((label, i) => (
            <li
              key={label}
              aria-current={index === i ? 'step' : undefined}
              data-done={i < index || last}
            >
              <span>{i < index || last ? '✓' : i + 1}</span>
              {label}
            </li>
          ))}
        </ol>
      </div>
      <div className="flex gap-2 items-center">
        <button disabled={!index} onClick={() => jump(index - 1)}>
          Back
        </button>
        <button
          className="tour-primary"
          onClick={() =>
            change(
              last ? { index: 0, paused: false } : { ...state, paused: !paused }
            )
          }
        >
          {last ? (
            <RotateCcw size={15} />
          ) : paused ? (
            <Play size={15} />
          ) : (
            <Pause size={15} />
          )}
          {last ? 'Replay' : paused ? 'Resume' : 'Pause'}
        </button>
        <button disabled={last} onClick={() => jump(index + 1)}>
          Next
        </button>
        <button onClick={exit}>
          <X size={16} />
          Exit
        </button>
      </div>
    </div>
  );
}
