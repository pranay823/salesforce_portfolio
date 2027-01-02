import { Mail, Phone, Linkedin, Github, Mountain } from 'lucide-react';
import { portfolioRoute } from './chatNavigation';
import { useSearchParams } from 'react-router';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { X, Send, CircleCheck, ChevronDown } from 'lucide-react';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { sendEnquiry } from '../../api/enquiry';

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
  const [params, setParams] = useSearchParams();
  useEffect(() => {
    if (portfolioRoute(params.get('flow')) !== 'Contact') return;
    dialog.current?.showModal();
    const next = new URLSearchParams(params);
    next.delete('flow');
    setParams(next, { replace: true });
  }, [params, setParams]);
  const [state, setState] = useState<
    'idle' | 'sending' | 'sent' | 'duplicate' | 'error'
  >('idle');
  const pending = state === 'sending';
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    for (const key of ['fullName', 'message']) {
      const input = form.elements.namedItem(key) as
        HTMLInputElement | HTMLTextAreaElement;
      if (!input.value.trim()) {
        input.setCustomValidity('Please enter more than spaces.');
        input.reportValidity();
        return;
      }
    }
    setState('sending');
    try {
      const result = await sendEnquiry(data);
      if (result === 'sent') form.reset();
      setState(result);
    } catch {
      setState('error');
    }
  }
  return (
    <>
      <button
        data-highlight={highlight || undefined}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Mail size={16} />
        Contact
      </button>
      {createPortal(
        <dialog
          ref={dialog}
          aria-labelledby="contact-title"
          className="m-auto max-h-[92dvh] w-[min(560px,94vw)] overflow-y-auto rounded-2xl bg-white text-left text-sm text-[#032d60] shadow-2xl backdrop:bg-slate-950/45"
          onKeyDown={e => e.stopPropagation()}
        >
          <div className="flex items-center gap-3 border-b border-blue-100 bg-gradient-to-r from-sky-50 to-blue-50 p-5">
            <span className="rounded-xl bg-blue-600 p-3 text-white">
              <Mail size={22} />
            </span>
            <div>
              <h2 id="contact-title" className="text-xl font-bold">
                Contact Pranay
              </h2>
              <p>Start a conversation</p>
            </div>
            <Button
              variant="ghost"
              className="ml-auto"
              size="icon"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </Button>
          </div>
          {state === 'sent' ? (
            <div
              className="grid justify-items-center gap-3 p-7 text-center"
              role="status"
            >
              <CircleCheck size={42} className="text-green-700" />
              <h3 className="text-lg font-bold">Thanks for reaching out!</h3>
              <p>Your enquiry has been received.</p>
              <Button variant="outline" onClick={() => setState('idle')}>
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="p-5">
              <fieldset disabled={pending} className="grid min-w-0 gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 font-semibold">
                    Full name
                    <Input
                      name="fullName"
                      autoComplete="name"
                      required
                      maxLength={100}
                      onInput={e => e.currentTarget.setCustomValidity('')}
                      className="h-10 font-normal border-slate-300"
                    />
                  </label>
                  <label className="grid gap-1.5 font-semibold">
                    Email address
                    <Input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={80}
                      pattern=".+@.+[.].+"
                      className="h-10 font-normal border-slate-300"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  hidden
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                />
                <label className="grid gap-1.5 font-semibold">
                  Subject
                  <span className="relative block">
                    <select
                      className="peer h-10 w-full cursor-pointer appearance-none rounded-lg border border-slate-300 bg-white pl-2.5 pr-10 font-normal transition-colors hover:border-blue-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 forced-colors:appearance-auto"
                      name="subject"
                      defaultValue=""
                      required
                    >
                      <option disabled value="">
                        Select an enquiry type
                      </option>
                      {[
                        'Job Opportunity',
                        'Project Collaboration',
                        'Freelance Enquiry',
                        'Technical Discussion',
                        'General Enquiry',
                      ].map(item => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      size={18}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 peer-focus:text-blue-700 forced-colors:hidden"
                    />
                  </span>
                </label>
                <label className="grid gap-1.5 font-semibold">
                  Message
                  <textarea
                    name="message"
                    required
                    maxLength={3000}
                    rows={4}
                    onInput={e => e.currentTarget.setCustomValidity('')}
                    className="rounded-lg border border-slate-300 p-3 font-normal"
                    placeholder="What would you like to discuss?"
                  />
                </label>
                <p className="text-xs text-slate-600">
                  Your details will be stored in Salesforce to respond to your
                  enquiry.
                </p>
                {state === 'error' && (
                  <p role="alert" className="text-red-700">
                    I couldn’t confirm your submission. Please email me directly
                    using the address below.
                  </p>
                )}
                {state === 'duplicate' && (
                  <p role="alert">
                    An enquiry from this address was recently received. Please
                    wait 10 minutes before sending another.
                  </p>
                )}
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() => dialog.current?.close()}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-blue-700 text-white hover:bg-blue-800"
                  >
                    <Send />
                    {pending ? 'Sending…' : 'Send Message'}
                  </Button>
                </div>
              </fieldset>
            </form>
          )}
          <div className="grid gap-2 border-t border-slate-200 bg-slate-50 p-5 text-blue-700">
            <a
              className="flex items-center gap-2 break-all hover:underline"
              href="mailto:pranaysharma.ps.in@gmail.com"
            >
              <Mail size={17} />
              pranaysharma.ps.in@gmail.com
            </a>
            <a
              className="flex items-center gap-2 hover:underline"
              href="tel:+918949235686"
            >
              <Phone size={17} />
              +91 8949235686
            </a>
            <Profiles />
          </div>
        </dialog>,
        document.body
      )}
    </>
  );
}
