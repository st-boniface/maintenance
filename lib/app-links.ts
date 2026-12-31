// Installed apps open each other through their scheme, for example borrowed://add?name=Drill.
// A browser opens the web version instead: https://st-boniface.github.io/borrowed/#add?name=Drill.
// The details follow the # because browsers never send that part to a server.
const SITE = 'https://st-boniface.github.io';
const WEB_FOLDERS: Record<string, string> = {
  borrowed: 'borrowed',
  chores: 'chores',
  documents: 'documents',
  eventworkboard: 'events',
  inventory: 'inventory',
  maintenance: 'maintenance',
};

export function toWebAddress(link: string): string {
  const end = link.indexOf('://');
  const folder = WEB_FOLDERS[link.slice(0, end)];
  if (!folder) throw new Error(`No web version is known for ${link.slice(0, end)}`);
  return `${SITE}/${folder}/#${link.slice(end + 3)}`;
}

/** The link inside a web address of the app with this scheme, or null if it carries none. */
export function fromWebAddress(address: string, scheme: string): string | null {
  const hash = address.indexOf('#');
  const action = hash === -1 ? '' : address.slice(hash + 1);
  return /^(add|import|open)\?/.test(action) ? `${scheme}://${action}` : null;
}
