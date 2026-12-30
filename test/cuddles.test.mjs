import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enterRoom, isMessageVisible, openGame, readMessage, winQuiz } from './game-page.mjs';

const FRAME = 16;
const BORED = 'Mi sto annoiando, giochiamo?';
const PRAISE = 'Che belle coccole!';

const readPet = (game, kind = 'gatto') => {
  game.window.TopPet.saveNow();
  return JSON.parse(game.storage.getItem('toppet.v1')).pets[kind];
};
const readHearts = (game, kind) => readPet(game, kind).stars;

function pointTo(game, type, x, y) {
  const pointer = { type, pointerType: 'touch', pointerId: 1, clientX: x, clientY: y };
  game.element('cv')[`on${type}`](pointer);
}

function strokePet(game, duration) {
  const messages = [];
  let shown = isMessageVisible(game) ? game.element('say').children : null;
  for (let time = 0; time < duration; time += FRAME) {
    pointTo(game, 'pointermove', time % (2 * FRAME) ? 170 : 130, 207);
    game.advance(FRAME);
    const current = isMessageVisible(game) ? game.element('say').children : null;
    if (current === shown) continue;
    if (shown && messages.length) messages.at(-1).end = time;
    if (current) messages.push({ time, text: readMessage(game) });
    shown = current;
  }
  return messages;
}

function openRoom(settings) {
  const game = openGame(settings);
  enterRoom(game);
  pointTo(game, 'pointerdown', 150, 207);
  return game;
}

function openBoredRoom() {
  const game = openRoom();
  strokePet(game, 10_000);
  assert.equal(readHearts(game), 5);
  return game;
}

function countNewCuddles(game, kind) {
  const before = readHearts(game, kind);
  strokePet(game, 10_000);
  return readHearts(game, kind) - before;
}

function completeActivity(game, name) {
  game.element(`a-${name}`).click();
  for (let step = 0; step < 4000 && !game.window.TopPet.isAtBreak(); step += 1) {
    const [x, y] = [(step % 10) * 30 + 15, (Math.floor(step / 10) % 10) * 30 + 15];
    pointTo(game, 'pointerdown', x, y);
    game.advance(10 * FRAME);
    pointTo(game, 'pointerup', x, y);
    game.advance(FRAME);
  }
  assert.equal(game.window.TopPet.isAtBreak(), true, name);
  pointTo(game, 'pointerdown', 150, 207);
}

test('a finger that never lifts gets five cuddle rewards, then no hearts and no joy', () => {
  const game = openRoom();
  const { ART } = game.window.Art;
  const drawHeart = ART.cuore;
  let drawnHearts = 0;
  ART.cuore = (...details) => {
    drawnHearts += 1;
    drawHeart(...details);
  };
  const messages = strokePet(game, 5000);
  assert.equal(messages.filter(({ text }) => text.startsWith(PRAISE)).length, 5);
  assert.equal(readHearts(game), 5);
  assert.ok(drawnHearts > 0);
  strokePet(game, 3000);
  const { gioia: joy } = readPet(game);
  drawnHearts = 0;
  strokePet(game, 20_000);
  assert.equal(readHearts(game), 5);
  assert.equal(drawnHearts, 0);
  assert.ok(readPet(game).gioia < joy - 0.02);
});

test('the bored message waits for the fifth reward to be read and is not repeated at each stroke', () => {
  const game = openRoom();
  const messages = strokePet(game, 30_000);
  const lastPraise = messages.findLast(({ text }) => text.startsWith(PRAISE));
  assert.ok(lastPraise.end - lastPraise.time >= 5400);
  const bored = messages.filter(({ text }) => text === BORED);
  assert.ok(bored.length >= 2);
  assert.ok(bored[0].time >= lastPraise.end);
  for (const { time, end = Infinity } of bored) assert.ok(end - time >= 3900);
  for (const [index, { time }] of bored.slice(1).entries()) assert.ok(time - bored[index].end >= 5000);
});

test('the bored message comes only when the child strokes the pet', () => {
  const game = openRoom();
  strokePet(game, 3000);
  pointTo(game, 'pointerup', 150, 207);
  for (let time = 0; time < 30_000; time += FRAME) {
    game.advance(FRAME);
    assert.notEqual(isMessageVisible(game) && readMessage(game), BORED);
  }
});

test('the photo countdown is not replaced by the bored message', () => {
  const game = openBoredRoom();
  game.advance(20_000);
  game.element('a-foto').click();
  assert.deepEqual(strokePet(game, 2900).map(({ text }) => text).filter((text) => text === BORED), []);
});

for (const name of ['pappa', 'bagno', 'palla', 'nanna', 'vola']) {
  test(`the cuddles come back after ${name} is completed, not when it is left`, () => {
    const game = openBoredRoom();
    game.element(`a-${name}`).click();
    game.advance(500);
    game.element(`a-${name}`).click();
    assert.equal(countNewCuddles(game), 0);
    completeActivity(game, name);
    assert.equal(countNewCuddles(game), 5);
  });
}

test('the cuddles come back after a won quiz, not when it is left', () => {
  const game = openBoredRoom();
  game.window.Giochi.play('inglese');
  game.element('bX').click();
  assert.equal(countNewCuddles(game), 0);
  winQuiz(game);
  assert.equal(countNewCuddles(game), 5);
});

test('the cuddles come back after a race that is finished without winning', () => {
  const game = openBoredRoom();
  const hearts = readHearts(game);
  game.window.Giochi.play('corsa');
  for (let time = 0; time < 120_000 && game.element('board').className !== 'fine'; time += 100) game.advance(100);
  assert.equal(game.element('board').className, 'fine');
  game.element('lFine').click();
  assert.equal(readHearts(game), hearts);
  assert.equal(countNewCuddles(game), 5);
});

test('each pet has its own cuddles, and coming back does not give them again', () => {
  const game = openBoredRoom();
  const enterRoomOf = (kind) => {
    game.element('bHome').click();
    game.element(`pet-${kind}`).click();
    enterRoom(game);
  };
  enterRoomOf('cane');
  assert.equal(countNewCuddles(game, 'cane'), 5);
  enterRoomOf('gatto');
  assert.equal(countNewCuddles(game), 0);
});

test('the count of the cuddles is not saved', () => {
  const game = openBoredRoom();
  const saved = JSON.parse(game.storage.getItem('toppet.v1'));
  assert.deepEqual(Object.keys(saved).sort(), ['age', 'best', 'pets', 'sel', 'sound', 'v', 'wins']);
  assert.deepEqual(Object.keys(saved.pets.gatto).sort(), ['acc', 'at', 'col', 'fame', 'gioia', 'name', 'pulito', 'sonno', 'stars']);
});

test('strokes during the nap still help the pet to sleep and draw hearts', () => {
  const game = openBoredRoom();
  game.advance(5000);
  game.element('a-nanna').click();
  let drawnHearts = 0;
  game.window.Art.ART.cuore = () => (drawnHearts += 1);
  strokePet(game, 1000);
  assert.ok(drawnHearts > 0);
  assert.notEqual(readMessage(game), BORED);
});
