import { branches, profile } from './branches';

const portfolio = 'https://pranaysharma-dev-ed.develop.my.site.com/Portfolio/';
const sections = [profile, ...branches];

// Accept the short forms the agent can use in links and direct visits.
export function portfolioRoute(value: string | null) {
  const name = value?.replace(/\s+/g, '').toLowerCase();
  switch (name) {
    case 'home':
      return 'Home';
    case 'about':
    case 'aboutme':
      return profile.name;
    case 'journey':
    case 'myjourney':
      return 'MyJourney';
    case 'contact':
      return 'Contact';
    case 'resume':
    case 'résumé':
    case 'cv':
      return 'Resume';
    case 'trailhead':
      return 'Certifications';
    default:
      return sections.find(section => section.name.toLowerCase() === name)
        ?.name;
  }
}

// Only recognize published portfolio routes. Never navigate to arbitrary chat text.
export function chatDestination(event: Event) {
  const entry = (event as CustomEvent).detail?.conversationEntry;
  if (
    !['chatbot', 'bot', 'agent', 'agentforce'].includes(
      String(entry?.sender?.role).toLowerCase()
    )
  )
    return;
  let payload = entry.entryPayload;
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload);
    } catch {
      return;
    }
  }
  const text = payload?.abstractMessage?.staticContent?.text;
  if (typeof text !== 'string') return;
  const links = text.match(/https?:\/\/[^\s]+/g);
  if (links?.length !== 1) return;
  const link = links[0].replace(/[.)]+$/, '');
  if (!link.startsWith(portfolio)) return;
  const query = link.slice(portfolio.length);
  if (query && !/^\?flow=[^&#?]+$/.test(query)) return;
  const route = query
    ? portfolioRoute(new URLSearchParams(query).get('flow'))
    : 'Home';
  // A PDF should open only after the visitor clicks the link.
  if (!route || route === 'Resume') return;
  return { id: entry.identifier, route };
}
