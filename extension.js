// Optional scan lines, like an old CRT screen. Off unless switched on in settings
// or with the "Retro: Turn Scan Lines On or Off" command.
const vscode = require('vscode');

const SECTION = 'retroComputingThemes';
const STRENGTH = { light: 0.05, medium: 0.1, strong: 0.18 };

let lines; // the current decoration, or undefined when scan lines are off

// VS Code has no option for background stripes, so they are added after the colour value.
// "round" fits a whole number of stripes into each line of code, so there are no uneven joins.
const stripes = (rgb, alpha) =>
  `transparent; background-image: linear-gradient(to bottom, rgba(${rgb}, ${alpha}) 0 1px, transparent 1px); ` +
  'background-size: 100% 3px; background-repeat: repeat round';

function paint(editor) {
  if (!lines || !editor) return;
  const last = editor.document.lineCount - 1;
  editor.setDecorations(lines, [new vscode.Range(0, 0, last, 0)]);
}

function refresh() {
  if (lines) lines.dispose(); // also removes the stripes from every editor
  lines = undefined;
  const config = vscode.workspace.getConfiguration(SECTION);
  if (!config.get('scanLines')) return;
  const alpha = STRENGTH[config.get('scanLineStrength')] || STRENGTH.medium;
  lines = vscode.window.createTextEditorDecorationType({
    isWholeLine: true,
    dark: { backgroundColor: stripes('255, 255, 255', alpha) },
    light: { backgroundColor: stripes('0, 0, 0', alpha) }
  });
  vscode.window.visibleTextEditors.forEach(paint);
}

function toggle() {
  const config = vscode.workspace.getConfiguration(SECTION);
  return config.update('scanLines', !config.get('scanLines'), vscode.ConfigurationTarget.Global);
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand(`${SECTION}.toggleScanLines`, toggle),
    vscode.workspace.onDidChangeConfiguration((e) => { if (e.affectsConfiguration(SECTION)) refresh(); }),
    vscode.window.onDidChangeVisibleTextEditors((editors) => editors.forEach(paint)),
    vscode.workspace.onDidChangeTextDocument((e) =>
      vscode.window.visibleTextEditors.filter((ed) => ed.document === e.document).forEach(paint)),
    { dispose: () => lines && lines.dispose() }
  );
  refresh();
}

module.exports = { activate };
