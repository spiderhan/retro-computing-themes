// "Retro: Open Theme Dashboard": a page with a preview of every theme, one click to use it,
// and the font and CRT options in the same place. The page itself is in src/dashboard/.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vscode = require('vscode');
const { previews } = require('./previews');
const { currentTheme } = require('./fonts');
const fonts = require('./fonts.json');

const SECTION = 'retroComputingThemes';
const COMMAND = `${SECTION}.openDashboard`;
const SHOWN = 'dashboardShown';
const STRENGTHS = ['light', 'medium', 'strong'];

let panel; // the open dashboard, if there is one
let before; // the theme in use when it was opened

async function useTheme(label) {
  const { Global } = vscode.ConfigurationTarget;
  const { kind } = vscode.window.activeColorTheme;
  let setting = 'colorTheme';
  // When VS Code follows the computer's light/dark mode, it reads one of these settings instead.
  if (vscode.workspace.getConfiguration('window').get('autoDetectColorScheme')) {
    if (kind === vscode.ColorThemeKind.Dark) setting = 'preferredDarkColorTheme';
    if (kind === vscode.ColorThemeKind.Light) setting = 'preferredLightColorTheme';
  }
  await vscode.workspace.getConfiguration('workbench').update(setting, label, Global);
  if (vscode.workspace.getConfiguration('workbench').get(setting) !== label) {
    vscode.window.showWarningMessage(`${label} is set, but this project's own settings choose a different theme, so it won't show here.`);
  }
}

function sendState() {
  if (!panel) return;
  const theme = currentTheme();
  const config = vscode.workspace.getConfiguration(SECTION);
  panel.webview.postMessage({
    theme,
    before,
    scanLines: !!config.get('scanLines'),
    scanLineStrength: config.get('scanLineStrength'),
    textGlow: !!config.get('textGlow')
  });
}

function page(webview, root, themes) {
  const folder = path.join(root, 'src', 'dashboard');
  const uri = (...parts) => webview.asWebviewUri(vscode.Uri.file(path.join(root, ...parts))).toString();
  const nonce = crypto.randomBytes(16).toString('hex');
  const faces = fonts.filter((f) => f.file)
    .map((f) => `@font-face { font-family: '${f.family}'; src: url('${uri('fonts', f.file)}'); }`).join('\n');
  const values = {
    csp: `default-src 'none'; style-src ${webview.cspSource} 'unsafe-inline'; font-src ${webview.cspSource}; script-src 'nonce-${nonce}'`,
    nonce,
    faces,
    style: uri('src', 'dashboard', 'page.css'),
    script: uri('src', 'dashboard', 'page.js'),
    themes: JSON.stringify(themes).replace(/</g, '\\u003c')
  };
  return fs.readFileSync(path.join(folder, 'page.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
}

function open(context) {
  if (panel) { panel.reveal(); return; }
  const root = context.extensionPath;
  const themes = previews(context.extension.packageJSON.contributes.themes, root);
  before = currentTheme();
  panel = vscode.window.createWebviewPanel(`${SECTION}.dashboard`, 'Retro Themes', vscode.ViewColumn.Active, {
    enableScripts: true,
    localResourceRoots: [vscode.Uri.file(path.join(root, 'src', 'dashboard')), vscode.Uri.file(path.join(root, 'fonts'))]
  });
  panel.iconPath = vscode.Uri.file(path.join(root, 'icon.png'));
  panel.onDidDispose(() => { panel = undefined; });

  const config = () => vscode.workspace.getConfiguration(SECTION);
  const actions = {
    ready: sendState,
    theme: ({ value }) => (themes.some((t) => t.label === value) || value === before) && useTheme(value),
    scanLines: ({ value }) => config().update('scanLines', !!value, vscode.ConfigurationTarget.Global),
    scanLineStrength: ({ value }) => STRENGTHS.includes(value) && config().update('scanLineStrength', value, vscode.ConfigurationTarget.Global),
    textGlow: ({ value }) => config().update('textGlow', !!value, vscode.ConfigurationTarget.Global),
    useFont: () => vscode.commands.executeCommand(`${SECTION}.useRetroFont`),
    restoreFont: () => vscode.commands.executeCommand(`${SECTION}.restoreFont`)
  };
  panel.webview.onDidReceiveMessage(async (message) => {
    if (!Object.prototype.hasOwnProperty.call(actions, message.action)) return;
    try { await actions[message.action](message); }
    catch (e) { vscode.window.showErrorMessage(`That didn't work: ${e.message}`); sendState(); }
  });
  panel.webview.html = page(panel.webview, root, themes);
}

function activate(context) {
  // A way back to the dashboard, shown only while a retro theme is in use.
  const labels = context.extension.packageJSON.contributes.themes.map((t) => t.label);
  const button = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 0);
  button.text = '$(symbol-color) Retro';
  button.tooltip = 'Open the retro theme dashboard';
  button.command = COMMAND;
  const refresh = () => {
    if (labels.includes(currentTheme())) button.show(); else button.hide();
    sendState();
  };
  context.subscriptions.push(
    button,
    vscode.commands.registerCommand(COMMAND, () => open(context)),
    // Used by the list in the left-hand bar, so it is not in the Ctrl+Shift+P list.
    vscode.commands.registerCommand(`${SECTION}.useTheme`, (label) => labels.includes(label) && useTheme(label)),
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (['workbench', 'window', SECTION].some((s) => e.affectsConfiguration(s))) refresh();
    }),
    vscode.window.onDidChangeActiveColorTheme(refresh),
    { dispose: () => panel && panel.dispose() }
  );
  refresh();

  // The first time after installing, open by itself so people can find it.
  if (!context.globalState.get(SHOWN)) {
    context.globalState.update(SHOWN, true);
    open(context);
  }
}

module.exports = { activate };
