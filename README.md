# Retro Computing Themes

VS Code colour themes inspired by classic computers: Windows 95, 98 and XP, Mac OS 8,
the BBC Micro and green-screen terminals. Pick one with **Ctrl+K Ctrl+T**.

## What's where

| Folder / file   | What it is                                                |
|-----------------|-----------------------------------------------------------|
| `themes/`       | **The themes** - one `.json` file per theme. This is all you normally touch. |
| `icon.png`      | Icon shown in VS Code's Extensions list                   |
| `package.json`  | Extension settings - the theme list updates itself        |
| `scripts/`      | Helpers used by the commands below (no need to edit)      |
| `notes/`        | Old explanation notes and a code sample for testing colours |

The finished install file, `retro-computing-themes.vsix`, is saved one level up in `vscode themes`.

## First time only

Run `npm install` in this folder.

## Add a new theme

1. `npm run new-theme -- "Amiga Workbench"` makes a light starting theme
   (add `dark` on the end for a dark one).
2. Open the new file in `themes/` and change the colours.
3. Optional: press **F5** to preview it in a test window. Open `notes/test_theme.json` there to see lots of code colours at once.
4. `npm run release` - adds it to the list, builds the `.vsix` and installs it.
5. Reload VS Code (Ctrl+Shift+P > "Reload Window").

You can also just drop any theme `.json` file into `themes/` - `npm run release` picks it up.
Its name in the theme picker comes from the `"name"` line inside the file.

## Change an existing theme

Edit its file in `themes/`, then `npm run release` and reload VS Code.

## Remove a theme

Delete its file from `themes/`, then `npm run release`.

## If something goes wrong

If a theme file has a typo, `npm run release` stops and tells you which file.
