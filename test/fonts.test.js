// Runs the font commands against a small stand-in for VS Code. Run with: npm test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const Module = require('module');

const root = path.join(__dirname, '..');
let user, project, state, messages, answer, revealed, commands;

const config = (section) => {
  const id = (key) => `${section}.${key}`;
  return {
    get: (key) => project[id(key)] ?? user[id(key)],
    inspect: (key) => ({ globalValue: user[id(key)] }),
    update: async (key, value) => { if (value === undefined) delete user[id(key)]; else user[id(key)] = value; },
  };
};
const say = async (text) => { messages.push(text); const a = answer; answer = undefined; return a; };
const vscode = {
  ColorThemeKind: { Light: 1, Dark: 2 },
  ConfigurationTarget: { Global: 1 },
  Uri: { file: (p) => p, parse: (p) => p },
  env: { openExternal: async (url) => { revealed = url; } },
  workspace: { getConfiguration: config },
  window: {
    activeColorTheme: { kind: 2 },
    showInformationMessage: say, showWarningMessage: say, showErrorMessage: say,
  },
  commands: {
    registerCommand: (id, fn) => { commands[id.split('.')[1]] = fn; return {}; },
    executeCommand: async (_id, file) => { revealed = file; },
  },
};
const load = Module._load;
Module._load = (name, ...rest) => (name === 'vscode' ? vscode : load(name, ...rest));

test.beforeEach(() => {
  user = { 'workbench.colorTheme': 'BBC Micro' };
  project = {}; state = {}; messages = []; commands = {}; answer = revealed = undefined;
  require('../src/fonts').activate({
    extensionPath: root, subscriptions: [],
    globalState: {
      get: (k) => state[k],
      update: async (k, v) => { state[k] = v && JSON.parse(JSON.stringify(v)); },
    },
  });
});

test('sets the font, then puts the old one back', async () => {
  user['editor.fontFamily'] = 'Fira Code';
  await commands.useRetroFont();
  assert.match(user['editor.fontFamily'], /^'Bedstead'/);
  assert.equal(user['editor.fontSize'], 20);
  await commands.restoreFont();
  assert.equal(user['editor.fontFamily'], 'Fira Code');
  assert.ok(!('editor.fontSize' in user));
});

test('moving between two retro fonts still goes back to the original', async () => {
  user['editor.fontSize'] = 13;
  await commands.useRetroFont();
  user['workbench.colorTheme'] = 'Windows 95 Dark';
  await commands.useRetroFont();
  assert.match(user['editor.fontFamily'], /^'Fixedsys Excelsior 301'/);
  await commands.restoreFont();
  assert.equal(user['editor.fontSize'], 13);
  assert.ok(!('editor.fontFamily' in user));
});

test('a font changed by hand is left alone', async () => {
  await commands.useRetroFont();
  user['editor.fontSize'] = 22;
  await commands.restoreFont();
  assert.equal(user['editor.fontSize'], 22);
  assert.ok(!('editor.fontFamily' in user));
});

test('a theme with no font changes nothing', async () => {
  user['workbench.colorTheme'] = 'Default Dark Modern';
  const before = { ...user };
  await commands.useRetroFont();
  assert.deepEqual(user, before);
  assert.match(messages[0], /no matching font for "Default Dark Modern"/);
});

test('follows the preferred theme when VS Code matches the computer', async () => {
  Object.assign(user, { 'window.autoDetectColorScheme': true, 'workbench.preferredDarkColorTheme': 'Windows 98 Dark' });
  await commands.useRetroFont();
  assert.match(user['editor.fontFamily'], /Fixedsys/);
});

test('warns when the project sets its own font', async () => {
  project['editor.fontSize'] = 10;
  await commands.useRetroFont();
  assert.match(messages[0], /this project's own settings/);
});

test('the buttons show the font file and switch back', async () => {
  answer = 'Show font file';
  await commands.useRetroFont();
  assert.ok(fs.existsSync(revealed));
  answer = 'Switch back';
  await commands.useRetroFont();
  assert.ok(!('editor.fontFamily' in user));
});

test('a font that is not included opens its download page', async () => {
  user['workbench.colorTheme'] = 'ZX Spectrum';
  answer = 'Get the font';
  await commands.useRetroFont();
  assert.match(messages[0], /download it/);
  assert.match(revealed, /zx-spectrum\.ttf$/);
});

test('a font that comes with the computer has no file to show', async () => {
  user['workbench.colorTheme'] = 'Windows XP';
  await commands.useRetroFont();
  assert.match(messages[0], /Lucida Console, which comes with Windows/);
  assert.equal(revealed, undefined);
});

test('switching back with nothing switched on is harmless', async () => {
  await commands.restoreFont();
  assert.match(messages[0], /nothing to switch back/);
});

test('every font has its file and every theme name is real', () => {
  const all = require('../src/fonts.json').flatMap((f) => f.themes);
  assert.equal(new Set(all).size, all.length, 'a theme is listed twice');
  const labels = require('../package.json').contributes.themes.map((t) => t.label);
  for (const f of require('../src/fonts.json')) {
    if (f.file) assert.ok(fs.existsSync(path.join(root, 'fonts', f.file)), f.file);
    else assert.ok(f.comesWith || /^https:/.test(f.download), f.family);
    for (const t of f.themes) assert.ok(labels.includes(t), t);
  }
});
