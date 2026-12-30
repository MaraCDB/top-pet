/**
 * Copies Top-Pet into Top Pop Ville. Run it from the root of the top-pop repository:
 *   node ../top-pet/integrazione/sync-top-pet.mjs
 * It never runs by itself: updating the copy is always a choice.
 */
import { execFileSync } from 'node:child_process';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isCopied, removeParentsArea } from './embedded-copy.mjs';

const source = resolve(fileURLToPath(new URL('..', import.meta.url)));
const target = resolve(process.argv[2] ?? '.');
const git = (...args) => execFileSync('git', ['-C', source, ...args], { encoding: 'utf8' }).trim();

if (target === source || !existsSync(join(target, 'publish.json')) || !existsSync(join(target, 'docs')))
  throw new Error(`Not the top-pop repository: ${target}`);
if (git('status', '--porcelain', '--', 'site', 'integrazione')) throw new Error('top-pet has uncommitted changes: commit them first, so the copy has a precise version.');

const commit = git('rev-parse', 'HEAD');
const site = join(source, 'site');
const page = removeParentsArea(await readFile(join(site, 'index.html'), 'utf8'));
const copy = join(target, 'public', 'top-pet');
await rm(copy, { recursive: true, force: true });
await mkdir(copy, { recursive: true });
/* the service worker belongs to the Lab game only: Top Pop Ville has its own */
await cp(site, copy, { recursive: true, filter: (path) => isCopied(relative(site, path)) });
await writeFile(join(copy, 'index.html'), page);
await writeFile(join(copy, 'VERSION.json'), `${JSON.stringify({ source: 'top-pet', commit, copied: new Date().toISOString().slice(0, 10) }, null, 2)}\n`);
await mkdir(join(target, 'src', 'top-pet'), { recursive: true });
const banner = `// Copied from top-pet ${commit.slice(0, 7)}: do not edit here.\n`;
await writeFile(join(target, 'src', 'top-pet', 'top-pet-bridge.ts'), banner + (await readFile(join(source, 'integrazione', 'top-pet-bridge.ts'), 'utf8')));
console.log(`top-pet ${commit.slice(0, 7)} copied to public/top-pet and src/top-pet/top-pet-bridge.ts`);
