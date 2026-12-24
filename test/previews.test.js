// Checks the dashboard has what it needs for every theme. Run with: npm test
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { previews, OTHER } = require('../src/previews');
const catalogue = require('../src/catalogue.json');
const { themes } = require('../package.json').contributes;

const root = path.join(__dirname, '..');
const all = previews(themes, root);

test('every theme has a preview, a group and a year', () => {
  assert.strictEqual(all.length, themes.length);
  for (const t of all) {
    assert.notStrictEqual(t.group, OTHER, `${t.label} is missing from src/catalogue.json`);
    assert.ok(t.year, t.label);
    for (const [part, colour] of Object.entries(t.colours)) assert.match(colour, /^#[0-9a-f]{6}$/i, `${t.label} ${part}`);
  }
});

test('the catalogue only lists themes that exist', () => {
  const labels = themes.map((t) => t.label);
  assert.deepStrictEqual(Object.keys(catalogue).filter((name) => !labels.includes(name)), []);
});

test('previews use the real theme colours', () => {
  const c64 = all.find((t) => t.label === 'Commodore 64').colours;
  assert.deepStrictEqual([c64.background, c64.title, c64.keyword], ['#2E2C9B', '#706DEB', '#EFF347']);
});

test('a theme missing from the catalogue still appears, last', () => {
  const extra = previews([{ ...themes[0], label: 'Brand New' }, ...themes], root);
  assert.strictEqual(extra.at(-1).label, 'Brand New');
  assert.strictEqual(extra.at(-1).group, OTHER);
});
