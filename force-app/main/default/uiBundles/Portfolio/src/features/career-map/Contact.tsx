import { Mail, Phone, Linkedin, Github, Mountain } from 'lucide-react';
import { useRef } from 'react';

export const links = {
  LinkedIn: 'https://www.linkedin.com/in/pranaysharma7232',
  GitHub: 'https://github.com/pranay823',
  Trailblazer: 'https://www.salesforce.com/trailblazer/yc3sfgu3dt9pbzxd1a',
};

const icons = {
  LinkedIn: { Icon: Linkedin, color: 'bg-blue-50 text-[#0a66c2]' },
  GitHub: { Icon: Github, color: 'bg-slate-100 text-slate-950' },
  Trailblazer: { Icon: Mountain, color: 'bg-teal-50 text-teal-800' },
};

export function Profiles({ iconOnly = false }: { iconOnly?: boolean }) {
  if (iconOnly)
    return (
      <div className="flex gap-1 md:gap-3">
        {(Object.keys(links) as (keyof typeof links)[]).map(name => {
          const { Icon, color } = icons[name];
          return (
            <a
              key={name}
              href={links[name]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className={`group relative grid size-8 md:size-9 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 hover:shadow-sm motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 ${color}`}
            >
              <Icon aria-hidden="true" size={19} />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-full mb-1 hidden rounded-md bg-[#032d60] px-2 py-1 text-xs font-medium text-white group-hover:block group-focus-visible:block"
              >
                {name}
              </span>
            </a>
          );
        })}
      </div>
    );
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm font-semibold text-blue-700">
      {Object.entries(links).map(([name, url]) => (
        <a
          key={name}
          className="hover:underline"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {name}
        </a>
      ))}
    </div>
  );
}

export function Contact({ highlight }: { highlight: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        data-highlight={highlight || undefined}
        onClick={() => dialog.current?.showModal()}
      >
        <Mail size={16} /> Contact
      </button>
      <dialog
        className="contact-card"
        aria-labelledby="contact-title"
        ref={dialog}
        onKeyDown={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 id="contact-title" className="font-bold text-xl">
            Contact Pranay
          </h2>
          <form method="dialog">
            <button>Close</button>
          </form>
        </div>
        <a href="mailto:pranaysharma.ps.in@gmail.com">
          <Mail size={18} />
          pranaysharma.ps.in@gmail.com
        </a>
        <a href="tel:+918949235686">
          <Phone size={18} />
          +91 8949235686
        </a>
        <Profiles />
      </dialog>
    </>
  );
}
