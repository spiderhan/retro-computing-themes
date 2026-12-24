// Works out what each theme's little preview on the dashboard looks like, from the theme files themselves.
// A theme added to themes/ shows up on its own. Its group and year come from catalogue.json.
const path = require('path');
const { readJsonc } = require('./jsonc');
const catalogue = require('./catalogue.json');
const fonts = require('./fonts.json');

const OTHER = 'Other';

// Only plain hex colours are let through, without any see-through part.
const hex = (...choices) => {
  const found = choices.find((c) => /^#[0-9a-f]{6}/i.test(c || ''));
  return found ? found.slice(0, 7) : '#808080';
};

// The most specific rule that covers a kind of code wins, as in VS Code.
function tokenColour(theme, scope) {
  let best = { length: 0 };
  for (const rule of theme.tokenColors || []) {
    const colour = rule.settings && rule.settings.foreground;
    if (!colour) continue;
    for (const name of [].concat(rule.scope || []).flatMap((s) => s.split(',')).map((s) => s.trim())) {
      if ((scope === name || scope.startsWith(`${name}.`)) && name.length >= best.length) best = { length: name.length, colour };
    }
  }
  return best.colour;
}

function preview(entry, root) {
  const theme = readJsonc(path.join(root, entry.path));
  const c = theme.colors || {};
  const text = hex(c['editor.foreground']);
  const { group = OTHER, year } = catalogue[entry.label] || {};
  const font = fonts.find((f) => f.themes.includes(entry.label));
  return {
    label: entry.label,
    group,
    year,
    dark: entry.uiTheme !== 'vs' && entry.uiTheme !== 'hc-light',
    font: font && font.family,
    fontSize: font && font.size,
    colours: {
      background: hex(c['editor.background']),
      text,
      side: hex(c['sideBar.background'], c['editor.background']),
      sideText: hex(c['sideBar.foreground'], text),
      title: hex(c['titleBar.activeBackground'], c['editor.background']),
      titleText: hex(c['titleBar.activeForeground'], text),
      status: hex(c['statusBar.background'], c['editor.background']),
      statusText: hex(c['statusBar.foreground'], text),
      border: hex(c['sideBar.border'], c['editor.foreground']),
      keyword: hex(tokenColour(theme, 'keyword.control'), text),
      string: hex(tokenColour(theme, 'string.quoted.double'), text),
      number: hex(tokenColour(theme, 'constant.numeric'), text),
      comment: hex(tokenColour(theme, 'comment.line'), text),
      name: hex(tokenColour(theme, 'entity.name.function'), text)
    }
  };
}

// Same order as catalogue.json, with anything it doesn't list at the end.
function previews(themes, root) {
  const order = Object.keys(catalogue);
  const place = (t) => (order.includes(t.label) ? order.indexOf(t.label) : order.length);
  return themes.map((t) => preview(t, root)).sort((a, b) => place(a) - place(b));
}

module.exports = { previews, OTHER };
