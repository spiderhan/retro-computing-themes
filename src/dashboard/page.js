// Runs inside the dashboard page. It draws the previews and passes clicks to src/dashboard.js.
const vscode = acquireVsCodeApi();
const $ = (id) => document.getElementById(id);
const themes = JSON.parse($('data').textContent);
const STRENGTH = { light: 0.07, medium: 0.13, strong: 0.22 };
const cards = new Map();
let state = {};

const send = (action, value) => vscode.postMessage({ action, value });

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function paint(node, colour, background) {
  node.style.color = colour;
  if (background) node.style.background = background;
  return node;
}

function drawCard(theme) {
  const c = theme.colours;
  const card = el('button', `theme ${theme.dark ? 'dark' : 'light'}`);
  card.setAttribute('aria-label', `Use ${theme.label}`);

  const screen = el('span', 'screen');
  screen.style.borderColor = c.border;
  const bar = (left, right, colour, background) => {
    const node = paint(el('span', 'bar'), colour, background);
    node.append(el('span', '', left), el('span', '', right));
    return node;
  };
  const middle = el('span', 'middle');
  const side = paint(el('span', 'side', 'FILES\nhello.js\ngames.js'), c.sideText, c.side);
  const code = paint(el('span', 'code'), c.text);
  code.style.backgroundColor = c.background;
  if (theme.font) {
    code.style.fontFamily = `'${theme.font}', monospace`;
    code.style.fontSize = `${Math.min(theme.fontSize, 16)}px`;
  }
  const word = (kind, text) => paint(el('span', '', text), c[kind]);
  code.append(
    word('comment', '// say hello'), '\n',
    word('keyword', 'function'), ' ', word('name', 'greet'), '() {\n  ',
    word('keyword', 'if'), ' (year < ', word('number', '2000'), ')\n    ',
    word('keyword', 'return'), ' ', word('string', '"READY."'), '\n}'
  );
  middle.append(side, code);
  screen.append(bar('hello.js', '', c.titleText, c.title), middle, bar('main', 'Ln 1', c.statusText, c.status));

  const name = el('span', 'name');
  name.append(el('b', '', theme.label), el('span', 'note', theme.year || ''));
  card.append(screen, name);
  card.addEventListener('click', () => send('theme', theme.label));
  cards.set(theme.label, card);
  return card;
}

function draw() {
  for (const group of new Set(themes.map((t) => t.group))) {
    const section = el('section');
    const grid = el('div', 'grid');
    grid.append(...themes.filter((t) => t.group === group).map(drawCard));
    section.append(el('h2', '', group), grid);
    $('themes').append(section);
    const option = el('option', '', group);
    option.value = group;
    $('group').append(option);
  }
}

// Some old fonts are very wide, so shrink any code that doesn't fit its preview.
function fitCode() {
  for (const t of themes.filter((theme) => theme.font)) {
    const code = cards.get(t.label).querySelector('.code');
    if (code.clientWidth === 0) continue; // hidden by a filter
    code.style.fontSize = `${Math.min(t.fontSize, 16)}px`;
    if (code.scrollWidth > code.clientWidth) {
      code.style.fontSize = `${Math.floor(parseFloat(code.style.fontSize) * code.clientWidth / code.scrollWidth)}px`;
    }
  }
}

function filter() {
  const search = $('search').value.trim().toLowerCase();
  const group = $('group').value;
  const shade = $('shade').value;
  let shown = 0;
  for (const t of themes) {
    const match = `${t.label} ${t.year || ''}`.toLowerCase().includes(search) &&
      (!group || t.group === group) && (!shade || (shade === 'dark') === t.dark);
    cards.get(t.label).hidden = !match;
    if (match) shown++;
  }
  for (const section of document.querySelectorAll('section')) section.hidden = !section.querySelector('.theme:not([hidden])');
  $('none').hidden = shown > 0;
  fitCode();
  remember();
}

// VS Code throws the page away when another tab covers it, so keep what is needed to put it back.
const remember = () => vscode.setState({ search: $('search').value, group: $('group').value, shade: $('shade').value, scroll: window.scrollY });

function showState(next) {
  state = next;
  for (const t of themes) {
    cards.get(t.label).setAttribute('aria-pressed', String(t.label === state.theme));
    cards.get(t.label).querySelector('.note').textContent = t.label === state.theme ? 'In use' : t.year || '';
    cards.get(t.label).style.setProperty('--line', `rgba(${t.dark ? '255, 255, 255' : '0, 0, 0'}, ${STRENGTH[state.scanLineStrength] || STRENGTH.medium})`);
  }
  $('scanLines').checked = state.scanLines;
  $('scanLineStrength').value = state.scanLineStrength;
  $('textGlow').checked = state.textGlow;
  $('themes').classList.toggle('scan', state.scanLines);
  $('themes').classList.toggle('glow', state.textGlow);
  $('back').hidden = !state.before || state.before === state.theme;
  $('back').textContent = `Back to ${state.before}`;
  const current = themes.find((t) => t.label === state.theme);
  $('useFont').disabled = !current || !current.font;
  $('useFont').title = current && current.font ? `Sets your code font to ${current.font}` : 'There is no matching font for this theme yet';
}

draw();
const saved = vscode.getState();
if (saved) for (const id of ['search', 'group', 'shade']) $(id).value = saved[id];
filter();
if (saved) window.scrollTo(0, saved.scroll);

for (const id of ['search', 'group', 'shade']) $(id).addEventListener('input', filter);
window.addEventListener('scrollend', remember);
window.addEventListener('resize', fitCode);
document.fonts.ready.then(fitCode);
for (const id of ['scanLines', 'textGlow']) $(id).addEventListener('change', (e) => send(id, e.target.checked));
$('scanLineStrength').addEventListener('change', (e) => send('scanLineStrength', e.target.value));
for (const id of ['useFont', 'restoreFont']) $(id).addEventListener('click', () => send(id));
$('back').addEventListener('click', () => send('theme', state.before));
window.addEventListener('message', (e) => showState(e.data));
send('ready');
