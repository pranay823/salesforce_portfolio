import { useState } from 'react';
import { Layers, Search, X } from 'lucide-react';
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
            <select
              aria-label="Skill category"
              value={current.name}
              onChange={e => chooseCategory(e.target.value)}
            >
              {matches.map(g => (
                <option key={g.name} value={g.name}>
                  {g.name} ({g.skills.length})
                </option>
              ))}
            </select>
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
