// The Retro icon in VS Code's left-hand bar. It lists the themes by type of computer;
// clicking one uses it, and the first line opens the dashboard with the previews.
const vscode = require('vscode');
const { previews } = require('./previews');
const { currentTheme } = require('./fonts');

const SECTION = 'retroComputingThemes';

// A tiny screen in the theme's own colours.
function swatch({ background, title, keyword, border }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect x="1" y="2" width="14" height="12" fill="${background}"/>` +
    `<rect x="1" y="2" width="14" height="3" fill="${title}"/><path d="M3 8h7M3 11h5" stroke="${keyword}" stroke-width="1.5"/>` +
    `<rect x="1" y="2" width="14" height="12" fill="none" stroke="${border}"/></svg>`;
  return vscode.Uri.parse(`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`);
}

function dashboardItem() {
  const item = new vscode.TreeItem('Open dashboard with previews');
  item.iconPath = new vscode.ThemeIcon('preview');
  item.command = { command: `${SECTION}.openDashboard`, title: 'Open Theme Dashboard' };
  return item;
}

function groupItem(group) {
  const item = new vscode.TreeItem(group, vscode.TreeItemCollapsibleState.Expanded);
  item.group = group;
  return item;
}

function themeItem(theme) {
  const item = new vscode.TreeItem(theme.label);
  item.description = theme.label === currentTheme() ? 'In use' : String(theme.year || '');
  item.iconPath = swatch(theme.colours);
  item.command = { command: `${SECTION}.useTheme`, title: 'Use Theme', arguments: [theme.label] };
  return item;
}

function activate(context) {
  const changed = new vscode.EventEmitter();
  let themes; // read when the list is first shown, so VS Code starts no slower

  const list = {
    onDidChangeTreeData: changed.event,
    getTreeItem: (item) => item,
    getChildren: (item) => {
      themes = themes || previews(context.extension.packageJSON.contributes.themes, context.extensionPath);
      if (item) return themes.filter((t) => t.group === item.group).map(themeItem);
      return [dashboardItem(), ...[...new Set(themes.map((t) => t.group))].map(groupItem)];
    }
  };
  context.subscriptions.push(
    changed,
    vscode.window.registerTreeDataProvider(`${SECTION}.list`, list),
    vscode.window.onDidChangeActiveColorTheme(() => changed.fire())
  );
}

module.exports = { activate };
