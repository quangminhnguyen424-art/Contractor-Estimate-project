// Which side of the front door a visitor sees first on the web app.
// The website's "Start 14-day free trial" buttons open /app/?start=trial: that visitor has no account yet,
// so the door opens on Create account. Everyone else, and the phone app, gets Log in.

export type StartMode = 'in' | 'up';

/** `search` is the address's query string, for example `?start=trial`. */
export function startMode(search: string): StartMode {
  return /^\?(?:[^#]*&)?start=trial(?:&|$)/.test(search) ? 'up' : 'in';
}

/** How the visitor arrived, kept for as long as the page is open or until they are signed in. */
export function arrival(search: string) {
  let s = search;
  return {
    mode: (): StartMode => startMode(s),
    trial: (): boolean => startMode(s) === 'up',
    forget: () => { s = ''; },
  };
}

/** Read once when the page loads, before the router or the "Your language" screen can change the address. Empty on the phone app. */
export const ARRIVAL = arrival(typeof window !== 'undefined' && typeof window.location?.search === 'string' ? window.location.search : '');
