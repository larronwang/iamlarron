import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import ts from 'typescript';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(resolve(root, 'constants.ts'), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS }
}).outputText;
const module = { exports: {} };
runInNewContext(compiled, { module, exports: module.exports });
const { ALL_PROJECTS, KEY_PROJECTS, LARGE_PROJECTS, MEDIUM_PROJECTS, PROJECT_GROUPS } = module.exports;
const newIds = ['l-same-table', 'l-the-pass', 'l-classroom', 'm-calendar', 'm-snapshot'];
const mediumNewIds = ['l-same-table', 'l-the-pass'];

test('all 14 original projects remain; Question Parking Lot leads the large tier', () => {
  assert.equal(ALL_PROJECTS.length, 20);
  assert.deepEqual(Array.from(MEDIUM_PROJECTS.slice(0, 2), p => p.id), mediumNewIds);
  assert.deepEqual(Array.from(KEY_PROJECTS, p => p.id), ['l-classroom', 'l1', 'l2', 'l-last-atlas', 'l3', 'l4']);
  assert.equal(LARGE_PROJECTS.length, 6);
  assert.equal(ALL_PROJECTS.find(p => p.id === 'l-classroom').displaySize, 'large');
  for (const id of mediumNewIds) {
    assert.equal(ALL_PROJECTS.find(p => p.id === id).displaySize, 'medium');
    assert.ok(!LARGE_PROJECTS.some(p => p.id === id));
  }
  assert.deepEqual(Array.from(ALL_PROJECTS.slice(6, 8), p => p.id), mediumNewIds);
  for (const id of ['l1', 'l2', 'l3', 'l4', 'm1', 'm2', 'm3', 'm4', 's0', 's1', 's2', 's3', 's4', 's5']) {
    assert.ok(ALL_PROJECTS.some(p => p.id === id), `Missing original project ${id}`);
  }
  assert.equal(new Set(ALL_PROJECTS.map(p => p.id)).size, ALL_PROJECTS.length);
});

test('every new project has a real local cover, process images, captions and case-study content', () => {
  for (const project of ALL_PROJECTS.filter(p => newIds.includes(p.id))) {
    assert.ok(project.caseStudy.length >= 4);
    assert.equal(project.schematicImages.length, project.imageCaptions.length);
    for (const url of [project.imageUrl, ...project.schematicImages]) {
      assert.ok(url.startsWith('/projects/'));
      assert.ok(existsSync(resolve(root, 'public', url.slice(1))), `Missing asset: ${url}`);
    }
  }
});

test('demo destinations are correct and the self-contained game is included', () => {
  assert.equal(ALL_PROJECTS.find(p => p.id === 'l-same-table').externalUrl, 'https://same-table-next-time.netlify.app');
  const pass = ALL_PROJECTS.find(p => p.id === 'l-the-pass');
  assert.equal(pass.externalUrl, '/play/the-pass/index.html');
  const html = readFileSync(resolve(root, 'public', pass.externalUrl.slice(1)), 'utf8');
  assert.match(html, /The Pass/);
  const files = html.match(/Build\/[\w.]+/g);
  assert.equal(files.length, 4);
  for (const file of files) assert.ok(existsSync(resolve(root, 'public/play/the-pass', file)), `Missing build file: ${file}`);
});

test('HCI contribution, team attribution and unvalidated concepts are explicit', () => {
  const hci = ALL_PROJECTS.find(p => p.id === 'l-classroom');
  const text = hci.caseStudy.map(s => s.body).join(' ');
  assert.match(hci.status, /In progress/);
  assert.match(text, /four-person team project/);
  assert.match(text, /designed and built the whole Figma prototype/);
  assert.match(text, /Teammates ran/);
  assert.match(text, /think-aloud session with a student/);
  assert.match(text, /One student and one expert cannot show how common/);
  assert.doesNotMatch(JSON.stringify(hci), /Nolen|Spezzo|Soylu|Dr\. Lee/);
  assert.equal(hci.externalUrl, '/case-studies/question-parking-lot.html');
  assert.equal(hci.extraLinks.map(l => l.label).join(' | '), 'Live prototype · Student | Live prototype · Instructor | Figma prototype · Student | Figma prototype · Instructor');
  assert.ok(hci.extraLinks.slice(2).every(l => l.url.startsWith('https://www.figma.com/proto/CQxlXj2BGaYYTSDvdYpBt9')));
  const used = hci.gallery.flatMap(s => Array.from(s.images));
  assert.equal(used.slice().sort((a, b) => a - b).join(','), hci.schematicImages.map((_, i) => i).join(','));
  assert.ok(existsSync(resolve(root, 'public', hci.externalUrl.slice(1))));
});

test('The Last Atlas is the fourth large project with video, links and local images', () => {
  const atlas = ALL_PROJECTS.find(p => p.id === 'l-last-atlas');
  assert.equal(LARGE_PROJECTS[3].id, 'l-last-atlas');
  assert.equal(atlas.displaySize, 'large');
  assert.equal(atlas.videoUrl, 'https://youtu.be/nP0I2OrmhnE');
  assert.equal(atlas.externalUrl, 'https://editor.p5js.org/larronwang/full/J4-4TgwDn');
  assert.equal(atlas.schematicImages.length, atlas.imageCaptions.length);
  for (const url of [atlas.imageUrl, ...atlas.schematicImages]) {
    assert.ok(existsSync(resolve(root, 'public' + url)), `Missing ${url}`);
  }
  const used = atlas.gallery.flatMap(s => Array.from(s.images));
  assert.equal(used.slice().sort((a, b) => a - b).join(','), atlas.schematicImages.map((_, i) => i).join(','));
});

test('every project sits in exactly one index group', () => {
  const ids = PROJECT_GROUPS.flatMap(g => Array.from(g.ids));
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(ids.slice().sort(), ALL_PROJECTS.map(p => p.id).sort());
});

test('the calendar project credits the $1 recognizer and uses every image', () => {
  const cal = ALL_PROJECTS.find(p => p.id === 'm-calendar');
  assert.match(cal.caseStudy.map(s => s.body).join(' '), /Wobbrock, Wilson and Li/);
  const used = cal.gallery.flatMap(s => Array.from(s.images));
  assert.equal(used.slice().sort((a, b) => a - b).join(','), cal.schematicImages.map((_, i) => i).join(','));
});

test('Snapshot credits the team, uses every image and links its web build', () => {
  const snap = ALL_PROJECTS.find(p => p.id === 'm-snapshot');
  assert.ok(snap, 'Snapshot exists');
  assert.match(snap.role, /Team of 8/);
  assert.ok(snap.caseStudy.some(s => s.heading === 'Team and credits'));
  assert.equal(snap.externalUrl, '/play/snapshot/index.html');
  assert.ok(existsSync(new URL('../public/play/snapshot/index.pck', import.meta.url)), 'web build is in public/');
  const used = new Set(snap.gallery.flatMap(g => g.images));
  snap.schematicImages.forEach((_, i) => assert.ok(used.has(i), `image ${i} is in the gallery`));
  assert.equal(snap.imageCaptions.length, snap.schematicImages.length);
});
