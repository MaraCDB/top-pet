/**
 * Bridge between Top Pop Ville (host) and Top-Pet (same-origin iframe).
 * Protocol: PROTOCOLLO.md in the top-pet repository. Copy this file with the sync script.
 */
export const TOP_PET_PROTOCOL = 1;

export type PadKey = 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight' | 'a' | 'b';

export interface TopPetRecord {
  /** Name chosen by the player, at most 14 characters. */
  name: string;
  /** Index in `catalog.colors[species]`. */
  col: number;
  /** Hearts won with this pet. */
  stars: number;
  acc: { testa?: string; occhi?: string; corpo?: string; mano?: string };
  fame: number;
  pulito: number;
  sonno: number;
  gioia: number;
  /** Last time played, in ms. 0 = never opened: not adopted yet. */
  at: number;
}

/** Owned by Top-Pet: the host stores it as it is and reads only `sel` and `pets`. */
export interface TopPetState {
  v: number;
  sel: string;
  pets: Record<string, TopPetRecord>;
  [key: string]: unknown;
}

export interface TopPetCatalog {
  species: string[];
  colors: Record<string, string[]>;
  wear: string[];
  games: string[];
}

export interface TopPetOptions {
  container: HTMLElement;
  /** For example `${import.meta.env.BASE_URL}top-pet/index.html` */
  url: string;
  /** `null` the first time. */
  state: TopPetState | null;
  /** Species unlocked at the shelter. */
  species: string[];
  /** Allowed clothes and games; left out = all. */
  wear?: string[];
  games?: string[];
  /** The pet tapped at home; leave out when the bed was tapped. */
  pet?: string;
  sound?: boolean;
  reducedMotion?: boolean;
  onState: (state: TopPetState) => void;
  onClose: (state: TopPetState | null) => void;
  onError?: (code: string) => void;
}

export interface TopPetHandle {
  key: (key: PadKey, down: boolean) => void;
  pause: (on: boolean) => void;
  /** Asks Top-Pet to save and close; `onClose` always follows, within one second. */
  close: () => void;
}

const isState = (value: unknown): value is TopPetState =>
  typeof value === 'object' && value !== null && typeof (value as TopPetState).pets === 'object' && (value as TopPetState).pets !== null;

/** The pet that follows the player, or `null` when none has been adopted. */
export function followingPet(state: TopPetState | null, catalog: Pick<TopPetCatalog, 'colors'>) {
  const pet = state?.pets[state.sel];
  if (!state || !pet || !pet.at) return null;
  return { species: state.sel, name: pet.name, color: catalog.colors[state.sel]?.[pet.col] ?? null };
}

export function openTopPet(options: TopPetOptions): TopPetHandle {
  const frame = document.createElement('iframe');
  frame.title = 'Top-Pet';
  frame.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
  let opened = false;
  let closed = false;
  let last: TopPetState | null = null;

  const send = (type: string, payload: Record<string, unknown> = {}) =>
    frame.contentWindow?.postMessage({ type: `top-pet:${type}`, version: TOP_PET_PROTOCOL, ...payload }, location.origin);

  const finish = () => {
    if (closed) return;
    closed = true;
    clearTimeout(startTimer);
    removeEventListener('message', receive);
    frame.remove();
    options.onClose(last);
  };

  const receive = (event: MessageEvent) => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    const message = event.data as { type?: unknown; state?: unknown; code?: unknown } | null;
    if (!message || typeof message.type !== 'string') return;
    if (message.type === 'top-pet:ready' && !opened) {
      opened = true;
      clearTimeout(startTimer);
      const { state, species, wear, games, pet, sound, reducedMotion } = options;
      send('open', { state, species, wear, games, pet, sound, reducedMotion });
      frame.focus();
    }
    if (message.type === 'top-pet:state' && isState(message.state)) options.onState((last = message.state));
    if (message.type === 'top-pet:close') {
      if (isState(message.state)) options.onState((last = message.state));
      finish();
    }
    if (message.type === 'top-pet:error') options.onError?.(String(message.code));
  };

  const startTimer = setTimeout(() => {
    options.onError?.('timeout');
    finish();
  }, 15_000);
  addEventListener('message', receive);
  frame.src = `${options.url}#incorporato`;
  options.container.append(frame);

  return {
    key: (key, down) => send('key', { key, down }),
    pause: (on) => send('pause', { on }),
    close: () => {
      send('close');
      setTimeout(finish, 1000);
    },
  };
}
