import { useRef, useState } from 'react';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { branches, profile, type Flow } from './branches';
import resume from '../../assets/Pranay-Sharma-Resume.pdf?url';

import { initializeChat } from './webChat';

export function PranayAI({ open }: { open: (target: Flow) => void }) {
  const panel = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function launch() {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await initializeChat();
      if (!panel.current?.open) return;
      const api = window.embeddedservice_bootstrap?.utilAPI;
      if (!api) throw new Error('Chat unavailable');
      await api.launchChat();
      panel.current?.close();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  const link =
    'flex w-full items-center justify-between rounded-lg border border-blue-100 p-3 text-sm font-semibold text-blue-800 hover:bg-blue-50';
  return (
    <>
      <button
        aria-label="Open Pranay AI"
        aria-haspopup="dialog"
        aria-describedby="pranay-ai-tip"
        className="group relative flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-700 to-purple-600 px-2 text-sm font-semibold text-white shadow-sm hover:brightness-110 md:px-3"
        onClick={() => panel.current?.showModal()}
      >
        <Sparkles size={18} />
        <span className="hidden md:inline">Pranay AI</span>
        <span
          role="tooltip"
          id="pranay-ai-tip"
          className="pointer-events-none invisible absolute right-0 top-full z-10 mt-2 w-48 rounded-lg bg-[#032d60] p-2 text-center text-xs font-medium text-white shadow-md group-hover:visible group-focus-visible:visible"
        >
          Ask me anything about Pranay.
        </span>
      </button>
      <dialog
        ref={panel}
        onKeyDown={e => e.stopPropagation()}
        aria-label="Pranay AI"
        className="fixed inset-auto top-4 right-4 m-0 max-h-[calc(100dvh-2rem)] md:top-20 md:max-h-[calc(100dvh-6rem)] w-[min(360px,calc(100vw-2rem))] overflow-auto rounded-2xl bg-white text-left text-[#032d60] shadow-xl backdrop:bg-slate-950/20"
      >
        <div className="flex items-center gap-3 bg-gradient-to-r from-blue-700 to-indigo-700 p-5 text-white">
          <Sparkles />
          <h2 className="grow text-lg font-bold">Pranay AI</h2>
          <button
            aria-label="Close assistant"
            onClick={() => panel.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        <div className="grid gap-3 p-5 text-sm">
          <button
            disabled={busy}
            onClick={launch}
            className="rounded-lg bg-blue-700 p-3 font-semibold text-white"
          >
            {busy ? 'Opening chat…' : 'Chat with Pranay AI'}
          </button>
          {failed && (
            <p role="alert">
              {['localhost', '127.0.0.1'].includes(window.location.hostname)                ? 'Live chat requires the approved Experience Cloud domain. Explore the portfolio below.'                : 'Chat couldn’t open. Refresh the page or choose a section below.'}
            </p>
          )}
          {[profile, ...branches].map(target => (
            <button
              className={link}
              key={target.name}
              onClick={() => {
                panel.current?.close();
                open(target);
              }}
            >
              {target.name}
              <ArrowUpRight size={16} />
            </button>
          ))}
          <a
            className={link}
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            View résumé
            <ArrowUpRight size={16} />
          </a>
        </div>
      </dialog>
    </>
  );
}
