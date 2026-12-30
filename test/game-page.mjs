import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const SITE = new URL('../site/', import.meta.url);
const GAME_FILES = ['incorporato.js', 'pet.js', 'azione.js', 'giochi.js', 'game.js', 'cornice.js', 'parents.js'];

/** Reads a file of the site as text. */
export const readSiteFile = (name) => readFileSync(new URL(name, SITE), 'utf8');

function createClock() {
  let time = 0;
  let lastId = 0;
  const waiting = new Map();
  const schedule = (action, delay = 0) => {
    lastId += 1;
    waiting.set(lastId, { action, due: time + Math.max(1, delay) });
    return lastId;
  };
  const nextEntry = () => [...waiting].sort(([, first], [, second]) => first.due - second.due)[0];
  return {
    now: () => time,
    schedule,
    cancel: (id) => waiting.delete(id),
    advance(duration) {
      const end = time + duration;
      for (let entry = nextEntry(); entry && entry[1].due <= end; entry = nextEntry()) {
        const [id, { action, due }] = entry;
        waiting.delete(id);
        time = due;
        action(time);
      }
      time = end;
    },
  };
}

function createCanvasContext() {
  const answers = { measureText: () => ({ width: 10 }) };
  const gradient = { addColorStop() {} };
  return new Proxy(answers, {
    get: (target, name) => (name in target ? target[name] : () => gradient),
    set: () => true,
  });
}

function createClassList() {
  const names = new Set();
  return {
    add: (name) => names.add(name),
    remove: (name) => names.delete(name),
    contains: (name) => names.has(name),
    toggle: (name, isOn = !names.has(name)) => (isOn ? names.add(name) : names.delete(name)),
  };
}

class FakeElement extends EventTarget {
  hidden = false;
  children = [];
  parentElement = null;
  dataset = {};
  classList = createClassList();
  style = { setProperty() {} };
  clientWidth = 300;
  clientHeight = 300;
  constructor(id = '') {
    super();
    this.id = id;
  }
  get firstChild() {
    return (this.children[0] ??= new FakeElement());
  }
  getContext() {
    return createCanvasContext();
  }
  getBoundingClientRect() {
    return { left: 0, top: 0, width: 300, height: 300 };
  }
  getClientRects() {
    return this.hidden ? [] : [{}];
  }
  toDataURL() {
    return 'data:image/jpeg;base64,';
  }
  querySelector() {
    return new FakeElement();
  }
  querySelectorAll() {
    return [];
  }
  setAttribute() {}
  focus() {}
  blur() {}
  scrollIntoView() {}
  click() {
    this.onclick?.({ target: this });
  }
  append(...added) {
    this.children.push(...added);
  }
  prepend(...added) {
    for (const child of added) child.parentElement = this;
    this.children = [...added, ...this.children.filter((child) => !added.includes(child))];
  }
  replaceChildren(...added) {
    this.children = added;
  }
}

function createStorage() {
  const values = new Map();
  return {
    isBroken: false,
    getItem: (key) => values.get(key) ?? null,
    setItem(key, value) {
      if (this.isBroken) throw new Error('storage full');
      values.set(key, String(value));
    },
  };
}

function createAudioContextClass(created) {
  const createNode = () => {
    const param = { setValueAtTime() {}, exponentialRampToValueAtTime() {} };
    const node = { frequency: param, gain: param, Q: param, detune: param, start() {}, stop() {}, connect: (next) => next };
    return node;
  };
  return class {
    state = 'running';
    currentTime = 0;
    sampleRate = 100;
    destination = {};
    createOscillator = createNode;
    createGain = createNode;
    createBiquadFilter = createNode;
    createBufferSource = createNode;
    createBuffer = (channels, length) => ({ getChannelData: () => new Float32Array(length) });
    constructor() {
      created.push(this);
    }
    suspend() {
      this.state = 'suspended';
    }
    resume() {
      this.state = 'running';
    }
  };
}

function createKeyEvent(type, { key, repeat = false, isTrusted = false }) {
  const event = new Event(type, { cancelable: true });
  Object.defineProperties(event, {
    key: { value: key },
    repeat: { value: repeat },
    isTrusted: { value: isTrusted },
    target: { value: {} },
  });
  return event;
}

/** Loads the real files of the game, in the order of the page, on a small imitation of the browser. */
export function openGame({ embedded = false, mouseWidth = 0, parentsPackage, saved } = {}) {
  const clock = createClock();
  const pageElements = new Map();
  const createdElements = [];
  const audioContexts = [];
  const errors = [];
  const windowEvents = new EventTarget();
  const window = {};
  const document = new EventTarget();
  const getElement = (id) => {
    const created = createdElements.findLast((element) => element.id === id);
    if (created) return created;
    if (!pageElements.has(id)) pageElements.set(id, new FakeElement(id));
    return pageElements.get(id);
  };
  const storage = createStorage();
  if (saved) storage.setItem('toppet.v1', saved);
  Object.assign(document, {
    hidden: false,
    body: new FakeElement(),
    documentElement: new FakeElement(),
    fonts: { load: () => Promise.resolve() },
    fullscreenEnabled: true,
    fullscreenElement: null,
    getElementById: getElement,
    querySelector: () => null,
    querySelectorAll: () => [],
    createElement() {
      const element = new FakeElement();
      createdElements.push(element);
      return element;
    },
  });
  Object.assign(window, {
    window,
    document,
    addEventListener: windowEvents.addEventListener.bind(windowEvents),
    removeEventListener: windowEvents.removeEventListener.bind(windowEvents),
    dispatchEvent: windowEvents.dispatchEvent.bind(windowEvents),
    location: { hash: embedded ? '#incorporato' : '', protocol: 'https:', origin: 'https://game.test', search: '' },
    navigator: {},
    localStorage: storage,
    performance: { now: clock.now },
    setTimeout: clock.schedule,
    clearTimeout: clock.cancel,
    requestAnimationFrame: (action) => clock.schedule(action, 16),
    matchMedia: (query) => ({ matches: Number(/^\(min-width:(\d+)px/.exec(query)?.[1]) <= mouseWidth }),
    devicePixelRatio: 1,
    innerWidth: 400,
    innerHeight: 700,
    AudioContext: createAudioContextClass(audioContexts),
    KeyboardEvent: class {
      constructor(type, options) {
        return createKeyEvent(type, options);
      }
    },
    Image: function () {
      return new FakeElement();
    },
    Path2D: function () {
      return createCanvasContext();
    },
    console: { ...console, error: (...details) => errors.push(details) },
  });
  window.ParentsArea = parentsPackage;
  window.parent = embedded ? { postMessage() {} } : window;
  for (const id of ['panel', 'play', 'board', 'padlock', 'lab']) getElement(id).hidden = true;
  const context = vm.createContext(window);
  const run = (code, filename) => vm.runInContext(code, context, { filename });
  for (const name of GAME_FILES) run(readSiteFile(name), name);
  return {
    window,
    document,
    storage,
    errors,
    audioContexts,
    element: getElement,
    advance: clock.advance,
    press: (key) => {
      const event = createKeyEvent('keydown', { key, isTrusted: true });
      window.dispatchEvent(event);
      return event;
    },
    release: (key) => window.dispatchEvent(createKeyEvent('keyup', { key, isTrusted: true })),
  };
}

/** Enters the room of the chosen pet from the home. */
export function enterRoom(game) {
  game.element('go').click();
  game.advance(100);
}

/** Opens a quiz whose second answer is always the right one. */
export function playQuiz(game) {
  let question = 0;
  game.window.Giochi.QUIZ.inglese = () => {
    question += 1;
    return { id: question, q: `Domanda ${question}`, o: [{ h: 'no' }, { h: 'yes', ok: true }] };
  };
  game.window.Giochi.play('inglese');
}

/** Plays that quiz to the end, up to the message in the room. */
export function winQuiz(game) {
  playQuiz(game);
  for (let answer = 0; answer < 4; answer += 1) {
    game.element('c-1').click();
    game.advance(1700);
  }
  game.element('c-1').click();
  for (let frame = 0; frame < 200 && !isMessageVisible(game); frame += 1) game.advance(16);
  assert.equal(isMessageVisible(game), true);
}

/** Tells whether the pet is saying something. */
export function isMessageVisible(game) {
  return !game.element('say').hidden;
}

/** Returns the last words of the pet. */
export function readMessage(game) {
  return game.element('say').children[0];
}
