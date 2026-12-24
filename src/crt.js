// Optional old-monitor effects for the code area: scan lines and glowing text.
// Both are off until switched on in settings or with the "Retro:" commands.
const vscode = require('vscode');

const SECTION = 'retroComputingThemes';
const STRENGTH = { light: 0.05, medium: 0.1, strong: 0.18 };

let effects = []; // the decorations currently in use

// VS Code has no option for background stripes or text glow, so the extra styling is added after
// a normal value. If a future version stops accepting it, the effects vanish and nothing else changes.
// "round" fits a whole number of stripes into each line of code, so there are no uneven joins.
const stripes = (rgb, alpha) => ({
  backgroundColor: `transparent; background-image: linear-gradient(to bottom, rgba(${rgb}, ${alpha}) 0 1px, transparent 1px); ` +
    'background-size: 100% 3px; background-repeat: repeat round'
});

const scanLines = (alpha) => ({
  isWholeLine: true,
  dark: stripes('255, 255, 255', alpha),
  light: stripes('0, 0, 0', alpha)
});

// Only on dark themes: glowing dark text on a light screen just looks blurred.
const glow = () => ({
  dark: { textDecoration: 'none; text-shadow: 0 0 2px currentColor, 0 0 8px currentColor' }
});

function paint(editor) {
  const end = editor.document.lineAt(editor.document.lineCount - 1).range.end;
  for (const effect of effects) editor.setDecorations(effect, [new vscode.Range(new vscode.Position(0, 0), end)]);
}

function clear() {
  for (const effect of effects) effect.dispose(); // also removes it from every editor
  effects = [];
}

function refresh() {
  clear();
  const config = vscode.workspace.getConfiguration(SECTION);
  const wanted = [];
  if (config.get('scanLines')) wanted.push(scanLines(STRENGTH[config.get('scanLineStrength')] || STRENGTH.medium));
  if (config.get('textGlow')) wanted.push(glow());
  effects = wanted.map((options) => vscode.window.createTextEditorDecorationType(options));
  vscode.window.visibleTextEditors.forEach(paint);
}

function toggle(setting) {
  const config = vscode.workspace.getConfiguration(SECTION);
  return config.update(setting, !config.get(setting), vscode.ConfigurationTarget.Global);
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand(`${SECTION}.toggleScanLines`, () => toggle('scanLines')),
    vscode.commands.registerCommand(`${SECTION}.toggleTextGlow`, () => toggle('textGlow')),
    vscode.workspace.onDidChangeConfiguration((e) => { if (e.affectsConfiguration(SECTION)) refresh(); }),
    vscode.window.onDidChangeVisibleTextEditors((editors) => editors.forEach(paint)),
    vscode.workspace.onDidChangeTextDocument((e) =>
      vscode.window.visibleTextEditors.filter((editor) => editor.document === e.document).forEach(paint)),
    { dispose: clear }
  );
  refresh();
}

module.exports = { activate };
