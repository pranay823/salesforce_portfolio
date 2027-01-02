import { useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  GraduationCap,
  Users,
  X,
} from 'lucide-react';
import { journey } from './branches';

const symbols = [
  [GraduationCap, '#006ee0'],
  [Users, '#6843ce'],
  [CodeXml, '#007f88'],
  [BookOpen, '#7544cd'],
  [ChevronRight, '#6618cc'],
] as const;

export function Journey() {
  const panel = useRef<HTMLDialogElement>(null);
  const [index, select] = useState(0);
  const last = journey.length - 1;
  const item = journey[index];
  return (
    <>
      <div
        className="career-climb"
        role="group"
        aria-label="Journey milestones"
      >
        {journey.map((point, i) => {
          const [Icon, color] = symbols[i];
          return (
            <button
              key={point.date}
              className="career-step"
              aria-haspopup="dialog"
              style={{
                gridColumnStart: 1 + i,
                gridRowStart: journey.length - i,
              }}
              onClick={() => {
                select(i);
                panel.current?.showModal();
              }}
            >
              <span className="step-symbol" style={{ backgroundColor: color }}>
                <Icon size="65%" />
              </span>
              <span className="step-text">
                <strong>
                  {point.kind === 'Education' ? 'Education' : point.title}
                </strong>
                <span>
                  {point.kind === 'Education' ? point.title : point.role}
                </span>
                {point.kind === 'Education' && (
                  <span className="mt-1 text-slate-700">{point.role}</span>
                )}
                <span className="text-slate-600">{point.date}</span>
              </span>
              {i === last && (
                <span className="absolute top-3 right-3 size-3 bg-green-600 rounded-full">
                  <span className="sr-only">Current role</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
      <dialog
        ref={panel}
        aria-labelledby="milestone-heading"
        className="milestone-panel"
        onKeyDown={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between text-sm text-blue-800">
          {item.kind} · {index + 1} of {journey.length}
          <form method="dialog">
            <button aria-label="Close details" className="p-2">
              <X size={20} />
            </button>
          </form>
        </div>
        <div aria-live="polite">
          <h4 id="milestone-heading" className="text-2xl mt-3">
            {item.title}
          </h4>
          <div className="font-medium">{item.role}</div>
          <div className="my-4 text-sm text-blue-800">{item.date}</div>
          <p>{item.description}</p>
        </div>
        <div className="mt-6 flex gap-2">
          <button
            className="journey-nav"
            disabled={!index}
            onClick={() => select(index - 1)}
          >
            <ChevronLeft size={16} />
            Previous
          </button>
          <button
            className="journey-nav"
            disabled={index === last}
            onClick={() => select(index + 1)}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      </dialog>
    </>
  );
}
