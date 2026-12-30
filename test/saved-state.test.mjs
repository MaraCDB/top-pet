import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openGame } from './game-page.mjs';

const HTML = '<img src=x onerror=alert(1)>';
const PET = { name: 'Micia', col: 1, stars: 42, acc: { testa: 'fiocco' }, fame: 0.5, pulito: 0.25, sonno: 1, gioia: 0.75, at: 1767000000000, diploma: true };
const NORMAL_SAVE = {
  v: 1,
  sel: 'gatto',
  sound: 0,
  age: 3,
  wins: { inglese2: 4, corsa3: 1 },
  best: { 2: 11, 3: 9, corsa2: 0, labirinto3: 41 },
  pets: { gatto: PET, drago: { ...PET, name: 'Fumo' } },
};

const readSaved = (game) => game.storage.getItem('toppet.v1');

function cleanInHostGame(state) {
  const game = openGame({ embedded: true });
  const sent = [];
  game.window.parent.postMessage = (message) => sent.push(message);
  const data = { version: 1, type: 'top-pet:open', species: ['gatto'], state };
  game.window.dispatchEvent(Object.assign(new Event('message'), { data, origin: 'https://game.test', source: game.window.parent }));
  game.element('bCasa').click();
  return sent.findLast(({ type }) => type === 'top-pet:close').state;
}

test('a normal save passes unchanged', () => {
  const saved = JSON.stringify(NORMAL_SAVE);
  assert.equal(readSaved(openGame({ saved })), saved);
});

for (const field of ['wins', 'best']) {
  test(`${field} keeps only finite numbers`, () => {
    const dirty = { inglese2: HTML, forme2: NaN, ombre2: Infinity, memory2: { toString: 1 }, musica2: null, riciclo2: 5 };
    const state = cleanInHostGame({ ...NORMAL_SAVE, [field]: dirty });
    assert.equal(JSON.stringify(state[field]), '{"riciclo2":5}');
  });
}

test('dirty numbers do not reach the menu of the games', () => {
  const game = openGame({ saved: JSON.stringify({ ...NORMAL_SAVE, wins: { inglese3: HTML, forme3: 6 }, best: { 3: HTML } }) });
  game.element('go').click();
  game.element('a-giochi').click();
  const menu = game.element('card').innerHTML;
  assert.doesNotMatch(menu, /onerror/);
  assert.match(menu, /Vinto 6 volte/);
});

for (const key of ['constructor', '__proto__', 'drago']) {
  test(`a saved pet called ${key} does not stop the start and stays in the save`, () => {
    const game = openGame({ saved: `{"sel":"gatto","pets":{"${key}":{"stars":3},"gatto":{"stars":8}}}` });
    game.element('go').click();
    const { pets } = JSON.parse(readSaved(game));
    assert.deepEqual(Object.keys(pets), [key, 'gatto']);
    const [[, unknownPet], [, cat]] = Object.entries(pets);
    assert.equal(unknownPet.name, key);
    assert.equal(unknownPet.stars, 3);
    assert.equal(cat.stars, 8);
  });
}
