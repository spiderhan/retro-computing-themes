// "Use matching retro font": sets the editor font to the one that suits the current theme,
// and remembers the old font so it can be put back. Which theme gets which font is in fonts.json.
const path = require('path');
const vscode = require('vscode');
const fonts = require('./fonts.json');

const SAVED = 'fontsBeforeRetro';
const KEYS = ['fontFamily', 'fontSize'];

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function currentTheme() {
  const { ColorThemeKind } = vscode;
  const kind = vscode.window.activeColorTheme.kind;
  const workbench = vscode.workspace.getConfiguration('workbench');
  // When VS Code follows the computer's light/dark mode, the theme comes from these settings instead.
  if (vscode.workspace.getConfiguration('window').get('autoDetectColorScheme')) {
    if (kind === ColorThemeKind.Dark) return workbench.get('preferredDarkColorTheme');
    if (kind === ColorThemeKind.Light) return workbench.get('preferredLightColorTheme');
  }
  return workbench.get('colorTheme');
}

async function useRetroFont(context) {
  const theme = currentTheme();
  const font = fonts.find((f) => f.themes.includes(theme));
  if (!font) {
    vscode.window.showInformationMessage(`There is no matching font for "${theme}" yet. The extension's README lists the themes that have one.`);
    return;
  }

  const editor = vscode.workspace.getConfiguration('editor');
  const wanted = { fontFamily: `'${font.family}', Consolas, Menlo, monospace`, fontSize: font.size };
  const saved = context.globalState.get(SAVED) || {};
  const next = {};
  for (const key of KEYS) {
    const now = editor.inspect(key).globalValue;
    // Going from one retro font to another keeps the font from before the first one.
    const stillRetro = saved[key] && same(now, saved[key].set);
    // JSON drops undefined, so a missing "before" means the setting was not there.
    next[key] = { before: stillRetro ? saved[key].before : now, set: wanted[key] };
  }
  await context.globalState.update(SAVED, next);
  for (const key of KEYS) await editor.update(key, wanted[key], vscode.ConfigurationTarget.Global);

  const after = vscode.workspace.getConfiguration('editor');
  if (KEYS.some((key) => !same(after.get(key), wanted[key]))) {
    vscode.window.showWarningMessage("The retro font is set, but this project's own settings choose a different font or size, so it won't show here.");
    return;
  }

  // Most font files are included. Those with a stricter licence are downloaded from their own page,
  // and those that belong to Microsoft or Apple come with the computer.
  const show = font.file ? 'Show font file' : 'Get the font';
  const undo = 'Switch back';
  const install = `Font set to ${font.family}. If your code doesn't look different, install the font:`;
  let text = `${install} open the font file, choose Install, then quit and reopen VS Code.`;
  if (font.download) text = `${install} download it, open the file, choose Install, then quit and reopen VS Code.`;
  if (font.comesWith) text = `Font set to ${font.family}, which comes with ${font.comesWith}. On other computers you'll see a similar font instead.`;

  const choice = await vscode.window.showInformationMessage(text, ...(font.comesWith ? [undo] : [show, undo]));
  if (choice === undo) {
    await restoreFont(context);
  } else if (choice === show && font.file) {
    await vscode.commands.executeCommand('revealFileInOS', vscode.Uri.file(path.join(context.extensionPath, 'fonts', font.file)));
  } else if (choice === show) {
    await vscode.env.openExternal(vscode.Uri.parse(font.download));
  }
}

async function restoreFont(context) {
  const saved = context.globalState.get(SAVED);
  if (!saved) {
    vscode.window.showInformationMessage('The retro font is not switched on, so there is nothing to switch back.');
    return;
  }
  const editor = vscode.workspace.getConfiguration('editor');
  for (const key of KEYS) {
    // Leave the setting alone if it was changed by hand since.
    if (same(editor.inspect(key).globalValue, saved[key].set)) {
      await editor.update(key, saved[key].before, vscode.ConfigurationTarget.Global);
    }
  }
  await context.globalState.update(SAVED, undefined);
  vscode.window.showInformationMessage('Your previous font is back.');
}

function activate(context) {
  const run = (action) => async () => {
    try { await action(context); }
    catch (e) { vscode.window.showErrorMessage(`Couldn't change the font: ${e.message}`); }
  };
  context.subscriptions.push(
    vscode.commands.registerCommand('retroComputingThemes.useRetroFont', run(useRetroFont)),
    vscode.commands.registerCommand('retroComputingThemes.restoreFont', run(restoreFont))
  );
}

module.exports = { activate, currentTheme };
