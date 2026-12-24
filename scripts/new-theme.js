// Make a new theme by copying an existing one.
// Usage:  npm run new-theme -- "Amiga Workbench"          (copies Windows 95 Normal - a light theme)
//         npm run new-theme -- "ZX Spectrum" dark         (copies Windows 95 Dark - a dark theme)
const fs = require('fs');
const path = require('path');

const [name, kind] = process.argv.slice(2);
if (!name) { console.log('Give the new theme a name, e.g.  npm run new-theme -- "Amiga Workbench" dark'); process.exit(1); }

const themesDir = path.join(__dirname, '..', 'themes');
const base = kind === 'dark' ? 'Windows95-Dark-Theme.json' : 'Windows95-Normal-Theme.json';
const file = name.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-Theme.json';
const dest = path.join(themesDir, file);
if (fs.existsSync(dest)) { console.log(`themes/${file} already exists.`); process.exit(1); }

const src = fs.readFileSync(path.join(themesDir, base), 'utf8')
  .replace(/("name"\s*:\s*")[^"]*(")/, `$1${name}$2`);
fs.writeFileSync(dest, src);
console.log(`Created themes/${file} (a copy of ${base}). Change its colours, then run: npm run release`);
