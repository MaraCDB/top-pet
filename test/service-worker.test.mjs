import assert from 'node:assert/strict';
import { test } from 'node:test';
import vm from 'node:vm';
import { readSiteFile } from './game-page.mjs';

const SCOPE = 'https://game.test/top-pet/';
const START_ADDRESS = JSON.parse(readSiteFile('manifest.webmanifest')).start_url;

const resolve = (address) => new URL(address, SCOPE).href;
const withoutQuery = (address) => address.split('?')[0];

function createCache() {
  const copies = new Map();
  const getAddress = (request) => resolve(request.url ?? request);
  return {
    put: async (request, response) => void copies.set(getAddress(request), response),
    async match(request, { ignoreSearch = false } = {}) {
      const simplify = ignoreSearch ? withoutQuery : String;
      const saved = [...copies.keys()].find((address) => simplify(address) === simplify(getAddress(request)));
      return copies.get(saved);
    },
  };
}

async function installWorker({ oldCaches = [] } = {}) {
  const network = { release: 'first', isOnline: true };
  const listeners = {};
  const openCaches = new Map(oldCaches.map((name) => [name, createCache()]));
  const fetchPage = async ({ url }) => {
    if (!network.isOnline) throw new TypeError('Failed to fetch');
    const response = { ok: true, text: `${network.release} ${withoutQuery(url)}`, clone: () => ({ ...response }) };
    return response;
  };
  const caches = {
    keys: async () => [...openCaches.keys()],
    delete: async (name) => openCaches.delete(name),
    async open(name) {
      if (!openCaches.has(name)) openCaches.set(name, createCache());
      const cache = openCaches.get(name);
      const addAll = async (requests) => {
        for (const request of requests) await cache.put(request, await fetchPage(request));
      };
      return { ...cache, addAll };
    },
  };
  const self = {
    addEventListener: (type, listener) => (listeners[type] = listener),
    skipWaiting() {},
    clients: { claim() {} },
    registration: { scope: SCOPE },
  };
  const Request = class {
    constructor(address) {
      this.url = resolve(address);
    }
  };
  vm.runInContext(readSiteFile('sw.js'), vm.createContext({ self, caches, Request, fetch: fetchPage }));
  const dispatch = async (type, details = {}) => {
    const waiting = [];
    let answer;
    listeners[type]({ ...details, waitUntil: (promise) => waiting.push(promise), respondWith: (promise) => (answer = promise) });
    const response = await answer;
    await Promise.all(waiting);
    return response;
  };
  await dispatch('install');
  await dispatch('activate');
  return {
    network,
    cacheNames: () => [...openCaches.keys()],
    open: async (address) => (await dispatch('fetch', { request: { method: 'GET', url: resolve(address) } })).text,
  };
}

for (const address of ['./?app=1', './']) {
  test(`a page refreshed from ${address} is the one shown at the next opening, with and without the query`, async () => {
    const { network, open } = await installWorker();
    network.release = 'second';
    assert.equal(await open(address), `first ${SCOPE}`);
    network.isOnline = false;
    assert.equal(await open('./'), `second ${SCOPE}`);
    assert.equal(await open('./?app=1'), `second ${SCOPE}`);
  });
}

test('the installed icon and the scripts open without a network', async () => {
  const { network, open } = await installWorker();
  network.isOnline = false;
  assert.equal(await open(START_ADDRESS), `first ${SCOPE}`);
  assert.equal(await open('./'), `first ${SCOPE}`);
  assert.equal(await open('game.js'), `first ${SCOPE}game.js`);
});

test('a new version removes the copies of the published ones and keeps those of the other games', async () => {
  const { cacheNames } = await installWorker({ oldCaches: ['top-pet-1', 'top-pet-2', 'fiori-7', 'top-parking-2'] });
  const names = cacheNames();
  assert.deepEqual(names.slice(0, 2), ['fiori-7', 'top-parking-2']);
  assert.equal(names.length, 3);
  assert.match(names[2], /^top-pet-\d+$/);
});
