import { useLayoutEffect, useRef, useState } from 'react';
import { Check, LayoutGrid, Layers, Search, X } from 'lucide-react';
import { groups, skills, byName } from './skillCatalog';
import '../../styles/skills.css';

export function Skills({ pause }: { pause?: () => void }) {
  const [query, setQuery] = useState('');
  const [selection, select] = useState(groups[0].skills[0]);
  const term = query.trim().toLowerCase();
  const matches = groups
    .map(group => ({
      ...group,
      skills: group.skills.filter(
        s =>
          s.name.toLowerCase().includes(term) ||
          group.name.toLowerCase().includes(term)
      ),
    }))
    .filter(group => group.skills.length);
  const current =
    matches.find(group => group.skills.includes(selection)) ?? matches[0];
  const skill = current?.skills.includes(selection)
    ? selection
    : current?.skills[0];
  const related = skill?.related.map(name => byName.get(name)!) ?? [];
  const connections = [
    ...new Set(
      related.map(s => s.category).filter(name => name !== current?.name)
    ),
  ];
  const SkillIcon = skill?.icon;
  const sheet = useRef<HTMLDialogElement>(null);
  const rail = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = rail.current;
    if (!list) return;
    // Scroll only the category strip, keeping the page and search field in place.
    function revealSelection() {
      const button = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!list || !button || list.scrollWidth <= list.clientWidth) return;
      list.scrollLeft =
        button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2;
    }
    const observer = new ResizeObserver(revealSelection);
    observer.observe(list);
    revealSelection();
    return () => observer.disconnect();
  }, [current?.name, term]);

  function choose(name: string) {
    pause?.();
    select(byName.get(name)!);
    setQuery('');
  }
  function chooseCategory(name: string) {
    const group = matches.find(g => g.name === name);
    if (group) {
      pause?.();
      select(group.skills[0]);
    }
  }
  return (
    <article className="schema" aria-label="Skills schema">
      <div className="schema-bar">
        <h3>
          <Layers size={21} />
          Schema Builder
        </h3>
        <label>
          <Search size={17} />
          <input
            type="search"
            aria-label="Find a skill"
            placeholder="Find a skill"
            value={query}
            onFocus={pause}
            onChange={e => {
              setQuery(e.target.value);
              pause?.();
            }}
          />
        </label>
        <span role="status">
          {term
            ? matches.reduce((n, g) => n + g.skills.length, 0) + ' matches'
            : groups.length + ' categories · ' + skills.length + ' skills'}
        </span>
      </div>
      {!current ? (
        <div className="grid justify-items-center gap-4 py-12">
          No skills found.
          <button onClick={() => setQuery('')}>
            <X size={16} />
            Clear search
          </button>
        </div>
      ) : (
        <div className="schema-body">
          <div className="object-list" role="group" aria-label="Objects">
            <h4>Objects</h4>
            <div className="category-heading">
              <strong>Categories</strong>
              <button
                aria-haspopup="dialog"
                onClick={() => {
                  pause?.();
                  sheet.current?.showModal();
                }}
              >
                <LayoutGrid size={16} /> View All
              </button>
            </div>
            <div
              className="category-rail"
              ref={rail}
              role="group"
              aria-label="Skill categories"
              onKeyDown={event => {
                const buttons = Array.from(
                  event.currentTarget.querySelectorAll('button')
                );
                const index = buttons.indexOf(
                  event.target as HTMLButtonElement
                );
                const next = {
                  ArrowLeft: index - 1,
                  ArrowRight: index + 1,
                  Home: 0,
                  End: buttons.length - 1,
                }[event.key];
                if (next === undefined || !buttons[next]) return;
                event.preventDefault();
                buttons[next].focus();
              }}
            >
              {matches.map(g => (
                <button
                  key={g.name}
                  aria-pressed={current.name === g.name}
                  onClick={() => chooseCategory(g.name)}
                >
                  <g.icon size={18} />
                  {g.name}
                  <small>{g.skills.length}</small>
                </button>
              ))}
            </div>
            <dialog
              ref={sheet}
              className="category-sheet"
              aria-labelledby="category-title"
              onKeyDown={event => event.stopPropagation()}
              onClick={event => {
                if (event.target === event.currentTarget)
                  sheet.current?.close();
              }}
            >
              <div className="category-sheet-title">
                <h3 id="category-title">All categories</h3>
                <button
                  aria-label="Close categories"
                  onClick={() => sheet.current?.close()}
                >
                  <X size={20} />
                </button>
              </div>
              <div className="category-grid">
                {groups.map(group => (
                  <button
                    key={group.name}
                    aria-pressed={current.name === group.name}
                    onClick={() => {
                      sheet.current?.close();
                      choose(group.skills[0].name);
                    }}
                  >
                    <group.icon size={22} />
                    <span>{group.name}</span>
                    <small>{group.skills.length} skills</small>
                    {current.name === group.name && (
                      <Check className="category-check" size={17} />
                    )}
                  </button>
                ))}
              </div>
            </dialog>
          </div>
          <div className="schema-board">
            <div
              className="schema-table"
              role="group"
              aria-label="Skills in category"
            >
              <h4>
                <current.icon size={19} />
                {current.name}
              </h4>
              {current.skills.map(s => (
                <button
                  key={s.name}
                  aria-pressed={s === skill}
                  onClick={() => {
                    pause?.();
                    select(s);
                  }}
                >
                  <s.icon size={19} />
                  {s.name}
                </button>
              ))}
            </div>
            {connections.length > 0 && (
              <div
                className="connections"
                role="group"
                aria-label="Connected objects"
              >
                {connections.map(category => {
                  const target = related.find(s => s.category === category)!;
                  const Icon = groups.find(g => g.name === category)!.icon;
                  return (
                    <button key={category} onClick={() => choose(target.name)}>
                      <Icon size={17} />
                      {category}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <div className="inspector" aria-label="Skill details" role="region">
            <h4>Skill details</h4>
            <div aria-live="polite">
              <h5>
                <SkillIcon size={32} />
                {skill.name}
              </h5>
              <p>{skill.description}</p>
            </div>
            <h4>Related skills</h4>
            {related.map(s => (
              <button key={s.name} onClick={() => choose(s.name)}>
                <s.icon size={18} />
                {s.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
