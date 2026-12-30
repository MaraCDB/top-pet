import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';
import { isCopied, removeParentsArea } from '../integrazione/embedded-copy.mjs';
import { openGame, readSiteFile } from './game-page.mjs';

const SITE = new URL('../site/', import.meta.url);
const LONG_PAUSE = 60_000;

function createPackage({ isApp = false, isAppLaunch = () => isApp, duringCreation = () => {}, failingStep = '' } = {}) {
  const calls = { options: null, launchNames: [], padlocks: [], links: [], breaks: 0, destroyed: 0 };
  const failAt = (step) => {
    if (step === failingStep) throw new Error(`${step} failed`);
  };
  return {
    calls,
    isAppLaunch(name) {
      calls.launchNames.push(name);
      return isAppLaunch(name);
    },
    createParentsArea(options) {
      calls.options = options;
      duringCreation(options);
      failAt('createParentsArea');
      return {
        attachEntry(button) {
          failAt('attachEntry');
          calls.padlocks.push(button);
        },
        guardLink(link) {
          failAt('guardLink');
          calls.links.push(link);
        },
        notifyBreak: () => (calls.breaks += 1),
        destroy: () => (calls.destroyed += 1),
      };
    },
  };
}

function openGameWithPackage({ packageSettings, ...settings } = {}) {
  const parentsPackage = createPackage(packageSettings);
  const game = openGame({ parentsPackage, ...settings });
  return { game, calls: parentsPackage.calls, options: parentsPackage.calls.options };
}

function openGameAt(address) {
  const tabMarks = new Map();
  const sessionStorage = { getItem: (key) => tabMarks.get(key) ?? null, setItem: (key, value) => tabMarks.set(key, value) };
  const location = new URL(address, 'https://game.test/top-pet/');
  const page = vm.createContext({ document: { baseURI: location.href }, URL, URLSearchParams, location, sessionStorage });
  vm.runInContext(readSiteFile('parents-area/parents-area.classic.js'), page);
  const { options } = openGameWithPackage({ packageSettings: { isAppLaunch: page.ParentsArea.isAppLaunch } });
  return { hasTimer: options.timer, marks: [...tabMarks.keys()] };
}

function enterRoom(game) {
  game.element('go').click();
  game.advance(100);
}

function playQuiz(game) {
  let question = 0;
  game.window.Giochi.QUIZ.inglese = () => {
    question += 1;
    return { id: question, q: `Domanda ${question}`, o: [{ h: 'no' }, { h: 'yes', ok: true }] };
  };
  game.window.Giochi.play('inglese');
}

function winQuiz(game) {
  playQuiz(game);
  for (let answer = 0; answer < 4; answer += 1) {
    game.element('c-1').click();
    game.advance(1700);
  }
  game.element('c-1').click();
  for (let frame = 0; frame < 200 && !isMessageVisible(game); frame += 1) game.advance(16);
  assert.equal(isMessageVisible(game), true);
}

function isMessageVisible(game) {
  return !game.element('say').hidden;
}

function readMessage(game) {
  return game.element('say').children[0];
}

function assertFirstRequestIsOnTime(game) {
  game.advance(8800);
  assert.equal(isMessageVisible(game), false);
  game.advance(400);
  assert.equal(isMessageVisible(game), true);
  assert.equal(readMessage(game), 'Voglio fare il bagno!');
}

function recordGameKeys(game) {
  const keys = [];
  game.window.Azione.cur.G.key = (key, isDown) => keys.push([key, isDown]);
  return keys;
}

test('in the browser the package gets no timer and the link to the other games', () => {
  const { game, calls, options } = openGameWithPackage();
  assert.equal(options.gameId, 'top-pet');
  assert.equal(options.difficulty, 'small');
  assert.equal(options.timer, false);
  assert.equal(typeof options.version, 'string');
  assert.equal(JSON.stringify(options.links), '[{"label":"Altri giochi","url":"https://lab.maramelchiori.it/"}]');
  assert.deepEqual(calls.launchNames, ['top-pet']);
  assert.deepEqual(calls.padlocks, [game.element('padlock')]);
  assert.deepEqual(calls.links, [game.element('lab')]);
  assert.equal(game.element('padlock').hidden, false);
});

test('in the app the package gets the timer and no link to the other games', () => {
  const { options } = openGameWithPackage({ packageSettings: { isApp: true } });
  assert.equal(options.timer, true);
  assert.equal(options.links.length, 0);
});

test('the icon of the installed game turns the timer on, the plain address does not', () => {
  const manifest = JSON.parse(readSiteFile('manifest.webmanifest'));
  assert.deepEqual(openGameAt(manifest.start_url), { hasTimer: true, marks: ['top-pet:app'] });
  assert.deepEqual(openGameAt('./'), { hasTimer: false, marks: [] });
  assert.equal(manifest.id, './');
  assert.equal(manifest.scope, './');
});

test('isMuted follows the sound button', () => {
  const { game, options } = openGameWithPackage();
  assert.equal(options.isMuted(), false);
  game.element('bSound').click();
  assert.equal(options.isMuted(), true);
});

test('inside Top Pop Ville the parents area does not start', () => {
  const { game, calls } = openGameWithPackage({ embedded: true });
  assert.equal(calls.options, null);
  assert.equal(game.element('padlock').hidden, true);
});

test('without the package the game works, with no padlock and a normal link', () => {
  const game = openGame();
  assert.deepEqual(game.errors, []);
  assert.equal(game.element('padlock').hidden, true);
  assert.equal(game.element('lab').hidden, false);
  enterRoom(game);
  playQuiz(game);
  game.element('bX').click();
  game.element('bHome').click();
  assert.equal(game.element('home').hidden, false);
});

for (const failingStep of ['createParentsArea', 'attachEntry', 'guardLink']) {
  test(`when ${failingStep} throws the padlock stays hidden and the game is not paused`, () => {
    const { game, calls } = openGameWithPackage({
      packageSettings: { failingStep, duringCreation: (options) => options.onPause() },
    });
    assert.equal(game.errors.length, 1);
    assert.equal(game.element('padlock').hidden, true);
    assert.equal(game.element('lab').hidden, false);
    assert.deepEqual(calls.links, []);
    assert.equal(calls.destroyed, failingStep === 'createParentsArea' ? 0 : 1);
    assert.equal(game.window.Incorporato.pausa, false);
    enterRoom(game);
    game.element('bHome').click();
    assert.equal(calls.breaks, 0);
  });
}

test('onPause can run while the package is still being created', () => {
  const { game, options } = openGameWithPackage({ packageSettings: { duringCreation: ({ onPause }) => onPause() } });
  assert.deepEqual(game.errors, []);
  assert.equal(game.window.Incorporato.pausa, true);
  assert.equal(game.element('padlock').hidden, false);
  options.onResume();
  assert.equal(game.window.Incorporato.pausa, false);
});

test('the padlock moves together with the link to the other games', () => {
  for (const [mouseWidth, padlockPlace, fullscreenPlace] of [[0, 'home', 'home'], [560, 'home', 'body'], [759, 'home', 'body'], [760, 'body', 'body']]) {
    const { game } = openGameWithPackage({ mouseWidth });
    const places = { home: game.element('home'), body: game.document.body };
    assert.equal(game.element('padlock').parentElement, places[padlockPlace], `padlock at ${mouseWidth}`);
    assert.equal(game.element('lab').parentElement, places[padlockPlace], `link at ${mouseWidth}`);
    assert.equal(game.element('fullscreen').parentElement, places[fullscreenPlace], `full screen at ${mouseWidth}`);
  }
});

test('isAtBreak is true only on the home and in the quiet room', () => {
  const { game, options } = openGameWithPackage();
  assert.equal(options.isAtBreak(), true, 'home');
  enterRoom(game);
  assert.equal(options.isAtBreak(), true, 'room');
  game.element('a-giochi').click();
  assert.equal(options.isAtBreak(), false, 'open window');
  game.element('gNo').click();
  assert.equal(options.isAtBreak(), true, 'closed window');
  playQuiz(game);
  assert.equal(options.isAtBreak(), false, 'game');
  game.element('bX').click();
  assert.equal(options.isAtBreak(), true, 'closed game');
  game.element('a-pappa').click();
  assert.equal(options.isAtBreak(), false, 'activity');
  game.element('a-foto').click();
  assert.equal(options.isAtBreak(), false, 'photo countdown');
  game.advance(3500);
  assert.equal(options.isAtBreak(), false, 'photo window');
  game.element('pNo').click();
  assert.equal(options.isAtBreak(), true, 'closed photo');
});

test('the package hears of a break when a game closes, when it is won and on the way home', () => {
  const { game, calls, options } = openGameWithPackage();
  enterRoom(game);
  playQuiz(game);
  assert.equal(calls.breaks, 0);
  game.element('bX').click();
  assert.equal(calls.breaks, 1);
  playQuiz(game);
  for (let answer = 0; answer < 5; answer += 1) {
    assert.equal(calls.breaks, 1);
    game.element('c-1').click();
    game.advance(1700);
  }
  assert.equal(calls.breaks, 2);
  assert.equal(options.isAtBreak(), true);
  game.element('bHome').click();
  assert.equal(calls.breaks, 3);
});

test('beforeRest saves on the home and in the room, and tells when saving failed', () => {
  const { game, options } = openGameWithPackage();
  const readSaved = () => JSON.parse(game.storage.getItem('toppet.v1'));
  assert.equal(options.beforeRest(), true);
  assert.equal(readSaved().sel, 'gatto');
  enterRoom(game);
  const enteredAt = readSaved().pets.gatto.at;
  while (Date.now() === enteredAt);
  assert.equal(options.beforeRest(), true);
  assert.ok(readSaved().pets.gatto.at > enteredAt);
  game.storage.isBroken = true;
  assert.equal(options.beforeRest(), false);
});

test('a pause releases the held keys of the keyboard and of the console', () => {
  const { game, options } = openGameWithPackage();
  enterRoom(game);
  game.window.Giochi.play('gelato');
  const keys = recordGameKeys(game);
  game.press('ArrowLeft');
  game.window.Cornice.tasto('ArrowRight', true);
  game.window.Cornice.tasto('a', true);
  options.onPause();
  for (const key of ['ArrowLeft', 'ArrowRight', ' ']) assert.ok(keys.some(([name, isDown]) => name === key && !isDown), key);
  options.onResume();
  keys.length = 0;
  game.window.Cornice.tasto('ArrowRight', true);
  assert.deepEqual(keys, [['ArrowRight', true]]);
});

test('during a pause the keys do not reach the game', () => {
  const { game, options } = openGameWithPackage();
  options.onPause();
  assert.equal(game.press('ArrowDown').defaultPrevented, false, 'home');
  options.onResume();
  assert.equal(game.press('ArrowDown').defaultPrevented, true, 'home after the pause');
  enterRoom(game);
  playQuiz(game);
  options.onPause();
  game.press('2');
  assert.equal(game.window.Giochi.G.r, 0);
  options.onResume();
  game.press('2');
  assert.equal(game.window.Giochi.G.r, 1);
  game.window.Giochi.play('gelato');
  const keys = recordGameKeys(game);
  options.onPause();
  keys.length = 0;
  assert.equal(game.press(' ').defaultPrevented, false);
  assert.deepEqual(keys, []);
  options.onResume();
  assert.equal(game.press(' ').defaultPrevented, true);
  assert.deepEqual(keys, [[' ', true]]);
});

test('a key released during a pause of the host game does not stay held', () => {
  const game = openGame();
  enterRoom(game);
  game.window.Giochi.play('gelato');
  const keys = recordGameKeys(game);
  game.press('ArrowLeft');
  game.window.Incorporato.pausa = true;
  game.release('ArrowLeft');
  assert.deepEqual(keys, [['ArrowLeft', true], ['ArrowLeft', false]]);
});

test('the next question and the hint wait for the end of the pause', () => {
  const { game, options } = openGameWithPackage();
  enterRoom(game);
  playQuiz(game);
  const title = () => game.element('bq').textContent;
  game.element('c-0').click();
  const hint = title();
  assert.notEqual(hint, 'Domanda 1');
  game.advance(500);
  options.onPause();
  game.advance(LONG_PAUSE);
  assert.equal(title(), hint);
  options.onResume();
  game.advance(400);
  assert.equal(title(), hint);
  game.advance(400);
  assert.equal(title(), 'Domanda 1');
  game.element('c-1').click();
  options.onPause();
  game.advance(LONG_PAUSE);
  assert.notEqual(title(), 'Domanda 2');
  options.onResume();
  game.advance(1700);
  assert.equal(title(), 'Domanda 2');
});

test('an old hint does not remove the message that follows it', () => {
  const { game } = openGameWithPackage();
  enterRoom(game);
  playQuiz(game);
  game.element('c-0').click();
  game.advance(500);
  game.element('c-1').click();
  const praise = game.element('bq').textContent;
  game.advance(800);
  assert.equal(game.element('bq').textContent, praise);
});

test('the message of a won game waits for the end of the pause', () => {
  const { game, options } = openGameWithPackage();
  enterRoom(game);
  winQuiz(game);
  const message = readMessage(game);
  game.advance(2000);
  options.onPause();
  game.advance(LONG_PAUSE);
  assert.equal(isMessageVisible(game), true);
  options.onResume();
  game.advance(3000);
  assert.equal(isMessageVisible(game), true);
  assert.equal(readMessage(game), message);
  game.advance(800);
  assert.equal(isMessageVisible(game), false);
});

test('an old message does not hide the one that follows it', () => {
  const { game } = openGameWithPackage();
  enterRoom(game);
  game.advance(3000);
  game.element('a-bagno').click();
  game.advance(3000);
  assert.equal(isMessageVisible(game), true);
  assert.equal(readMessage(game), 'Strofina le macchie!');
});

test('no request replaces the message right after a pause', () => {
  const { game, options } = openGameWithPackage();
  enterRoom(game);
  winQuiz(game);
  const message = readMessage(game);
  options.onPause();
  game.advance(LONG_PAUSE);
  options.onResume();
  game.advance(1000);
  assert.equal(readMessage(game), message);
});

test('the clock of the room works when the pause starts before the first frame', () => {
  const { game, options } = openGameWithPackage({ packageSettings: { duringCreation: ({ onPause }) => onPause() } });
  game.advance(LONG_PAUSE);
  options.onResume();
  game.advance(100);
  game.element('go').click();
  assertFirstRequestIsOnTime(game);
});

test('the clock of the room works when the host game pauses before the first frame', () => {
  const { game: savedGame } = openGameWithPackage();
  enterRoom(savedGame);
  const game = openGame({ embedded: true });
  const send = (data) => {
    const message = Object.assign(new Event('message'), { data: { version: 1, ...data }, origin: 'https://game.test', source: game.window.parent });
    game.window.dispatchEvent(message);
  };
  game.advance(5000);
  send({ type: 'top-pet:open', species: ['gatto'], state: JSON.parse(savedGame.storage.getItem('toppet.v1')), pet: 'gatto' });
  send({ type: 'top-pet:pause', on: true });
  game.advance(LONG_PAUSE);
  send({ type: 'top-pet:pause', on: false });
  assertFirstRequestIsOnTime(game);
});

test('the sounds of a bite wait for the end of the pause', () => {
  const { game, options } = openGameWithPackage();
  enterRoom(game);
  const [audioContext] = game.audioContexts;
  const { createBufferSource } = audioContext;
  let bites = 0;
  audioContext.createBufferSource = () => {
    bites += 1;
    return createBufferSource();
  };
  game.element('a-pappa').click();
  const canvas = game.element('cv');
  for (let place = 0; place < 400 && !bites; place += 1) {
    const touch = { pointerType: 'touch', pointerId: 1, clientX: (place % 20) * 15, clientY: Math.floor(place / 20) * 15 };
    canvas.onpointerdown({ ...touch, type: 'pointerdown' });
    canvas.onpointerup(touch);
    for (let frame = 0; frame < 100 && !bites; frame += 1) game.advance(16);
  }
  assert.equal(bites, 1);
  options.onPause();
  game.advance(LONG_PAUSE);
  assert.equal(bites, 1);
  options.onResume();
  game.advance(500);
  assert.equal(bites, 3);
});

test('the title of the race waits for the end of the pause', () => {
  const { game, options } = openGameWithPackage();
  enterRoom(game);
  game.window.Giochi.play('corsa');
  const title = () => game.element('bq').textContent;
  assert.equal(title(), 'Tocca per saltare!');
  for (let frame = 0; frame < 2000 && title() === 'Tocca per saltare!'; frame += 1) game.advance(16);
  const crash = title();
  assert.match(crash, /^(Splash!|Ahi, la siepe!|Bum!)$/);
  options.onPause();
  game.advance(LONG_PAUSE);
  assert.equal(title(), crash);
  options.onResume();
  game.advance(1000);
  assert.equal(title(), 'Tocca per saltare!');
});

test('the photo countdown waits for the end of the pause', () => {
  const { game, options } = openGameWithPackage();
  enterRoom(game);
  game.element('a-foto').click();
  game.advance(1500);
  options.onPause();
  game.advance(LONG_PAUSE);
  assert.equal(game.element('panel').hidden, true);
  options.onResume();
  game.advance(1000);
  assert.equal(game.element('panel').hidden, true);
  game.advance(1000);
  assert.equal(game.element('panel').hidden, false);
});

test('a pause suspends the sounds, and works before any sound exists', () => {
  const { game, options } = openGameWithPackage();
  options.onPause();
  options.onResume();
  assert.equal(game.audioContexts.length, 0);
  enterRoom(game);
  const [audioContext] = game.audioContexts;
  options.onPause();
  assert.equal(audioContext.state, 'suspended');
  options.onResume();
  assert.equal(audioContext.state, 'running');
});

test('the copied package has the two functions the game uses', () => {
  const page = vm.createContext({ document: { baseURI: 'https://game.test/' }, URL });
  vm.runInContext(readSiteFile('parents-area/parents-area.classic.js'), page);
  assert.equal(typeof page.ParentsArea.createParentsArea, 'function');
  assert.equal(typeof page.ParentsArea.isAppLaunch, 'function');
});

test('the padlock starts hidden and has an Italian name', () => {
  const [padlock] = readSiteFile('index.html').match(/<button[^>]*id="padlock"[^>]*>/);
  assert.match(padlock, / hidden /);
  assert.match(padlock, / aria-label="Area genitori"/);
});

test('the page loads the package before the frame, and parents.js last', () => {
  const scripts = [...readSiteFile('index.html').matchAll(/<script src="([^"]+)"/g)].map(([, name]) => name);
  assert.deepEqual(scripts.slice(-4), ['game.js', 'parents-area/parents-area.classic.js', 'cornice.js', 'parents.js']);
});

test('the service worker keeps every loaded file, and each one exists', async () => {
  let installation;
  const stored = [];
  const listeners = {};
  const worker = vm.createContext({
    self: { addEventListener: (type, listener) => (listeners[type] = listener), skipWaiting() {} },
    addEventListener: (type, listener) => (listeners[type] = listener),
    skipWaiting() {},
    caches: { open: async () => ({ addAll: async (requests) => stored.push(...requests) }) },
    Request: class {
      constructor(address) {
        this.address = address;
      }
    },
  });
  vm.runInContext(readSiteFile('sw.js'), worker);
  listeners.install({ waitUntil: (promise) => (installation = promise) });
  await installation;
  const names = stored.map(({ address }) => address);
  for (const name of names) assert.ok(existsSync(new URL(name, SITE)), name);
  const packageFiles = readdirSync(new URL('parents-area/', SITE)).filter((name) => !/^LICENSE-|^VERSION\.json$/.test(name));
  assert.deepEqual(
    names.filter((name) => name.startsWith('parents-area/')).sort(),
    packageFiles.map((name) => `parents-area/${name}`).sort(),
  );
  assert.ok(names.includes('parents.js'));
});

test('the copy for Top Pop Ville leaves out the parents area and the service worker', () => {
  for (const path of ['sw.js', 'parents.js', 'parents-area', 'parents-area/VERSION.json', 'parents-area\\nunito.woff2'])
    assert.equal(isCopied(path), false, path);
  for (const path of ['', 'index.html', 'game.js', 'cornice.js', 'font/lexend.woff2']) assert.equal(isCopied(path), true, path);
});

test('the page for Top Pop Ville loses only the two scripts of the parents area', () => {
  const page = readSiteFile('index.html');
  const copiedPage = removeParentsArea(page);
  assert.doesNotMatch(copiedPage, /<script src="parents/);
  assert.match(copiedPage, /<script src="game\.js"><\/script><script src="cornice\.js"><\/script>\r?\n<\/body>/);
  assert.throws(() => removeParentsArea(copiedPage), /site\/index\.html must contain this tag exactly once/);
});
