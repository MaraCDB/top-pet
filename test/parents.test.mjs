import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';
import { isCopied, removeParentsArea } from '../integrazione/embedded-copy.mjs';
import { openGame, readSiteFile } from './game-page.mjs';

const SITE = new URL('../site/', import.meta.url);
const LONG_PAUSE = 60_000;

function createPackage({ isApp = false, duringCreation = () => {}, failingStep = '' } = {}) {
  const calls = { options: null, launchNames: [], padlocks: [], links: [], breaks: 0, destroyed: 0 };
  const failAt = (step) => {
    if (step === failingStep) throw new Error(`${step} failed`);
  };
  return {
    calls,
    isAppLaunch(name) {
      calls.launchNames.push(name);
      return isApp;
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

test('the padlock moves together with the full screen button', () => {
  for (const [framed, parentName] of [[false, 'home'], [true, 'body']]) {
    const { game } = openGameWithPackage({ framed });
    const parent = parentName === 'body' ? game.document.body : game.element('home');
    assert.equal(game.element('padlock').parentElement, parent);
    assert.equal(game.element('fullscreen').parentElement, parent);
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

test('the page loads the package and then parents.js after the frame', () => {
  const scripts = [...readSiteFile('index.html').matchAll(/<script src="([^"]+)"/g)].map(([, name]) => name);
  assert.deepEqual(scripts.slice(-3), ['cornice.js', 'parents-area/parents-area.classic.js', 'parents.js']);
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
  assert.match(copiedPage, /<script src="cornice\.js"><\/script>\n<\/body>/);
  assert.throws(() => removeParentsArea(copiedPage), /site\/index\.html must contain this tag exactly once/);
});
