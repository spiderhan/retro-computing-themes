// Keeps package.json's theme list in step with the files in themes/.
// - New .json files in themes/ are added (label = the theme's "name", light/dark from its "type").
// - Entries whose file no longer exists are removed.
// - Existing entries (and their labels) are left alone.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pkgPath = path.join(root, 'package.json');
const themesDir = path.join(root, 'themes');

// Theme files may contain // and /* */ comments and trailing commas, which plain JSON.parse rejects.
function readJsonc(file) {
  const src = fs.readFileSync(file, 'utf8');
  let out = '', inStr = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      out += ch;
      if (ch === '\\') { out += src[++i]; continue; }
      if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') { inStr = true; out += ch; continue; }
    if (ch === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; out += '\n'; continue; }
    if (ch === '/' && src[i + 1] === '*') { i = src.indexOf('*/', i + 2) + 1; continue; }
    out += ch;
  }
  return JSON.parse(out.replace(/,(\s*[}\]])/g, '$1'));
}

const uiThemeFor = (type) =>
  type === 'dark' ? 'vs-dark' : type === 'hc' || type === 'hcDark' ? 'hc-black' : type === 'hcLight' ? 'hc-light' : 'vs';

const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const listed = pkg.contributes.themes;
const files = fs.readdirSync(themesDir).filter((f) => f.endsWith('.json')).sort();

const kept = listed.filter((t) => {
  const ok = files.includes(path.basename(t.path));
  if (!ok) console.log(`Removed from list (file gone): ${t.label}`);
  return ok;
});

for (const f of files) {
  if (kept.some((t) => path.basename(t.path) === f)) continue;
  let theme;
  try { theme = readJsonc(path.join(themesDir, f)); }
  catch (e) { console.error(`\n!! ${f} has a mistake in it and can't be read: ${e.message}\n`); process.exit(1); }
  const label = theme.name || f.replace(/\.json$/, '').replace(/[-_]/g, ' ');
  kept.push({ label, uiTheme: uiThemeFor(theme.type), path: `./themes/${f}` });
  console.log(`Added to list: ${label}`);
}

// Check every listed theme still reads cleanly, so a typo is caught before packaging.
for (const t of kept) {
  try { readJsonc(path.join(root, t.path)); }
  catch (e) { console.error(`\n!! ${t.path} has a mistake in it and can't be read: ${e.message}\n`); process.exit(1); }
}

pkg.contributes.themes = kept;
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 4) + '\n');
console.log(`${kept.length} themes ready.`);
