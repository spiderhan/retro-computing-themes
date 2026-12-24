# Retro Computing Themes

47 VS Code colour themes inspired by classic computers: home computers such as the
Commodore 64, ZX Spectrum and BBC Micro, desktops such as the Amiga, NeXTSTEP, Windows 95 and Mac OS,
and DOS and green-screen terminals.

## Install

You need [Node.js](https://nodejs.org) 22 or newer, and VS Code.

1. Download this project (green **Code** button on GitHub > **Download ZIP**, then unzip it) or clone it.
2. Open a terminal in the project folder and run:

   ```
   npm install
   npm run build
   npm run install-theme
   ```

3. Reload VS Code (Ctrl+Shift+P > "Reload Window", or Cmd+Shift+P on a Mac).

If the last command says `code` can't be found, install the file by hand instead: in VS Code's
Extensions panel, click **...** > **Install from VSIX** and choose `retro-computing-themes.vsix`,
which is in the folder that contains the project folder.

## Pick a theme

Press **Ctrl+K Ctrl+T** (**Cmd+K Cmd+T** on a Mac) and choose one.
They are grouped here the way VS Code lists them:

| Under "light"       | Under "dark"           |
|---------------------|------------------------|
| Amiga Workbench 3.1 | Amber Terminal         |
| Atari ST            | Amiga Workbench 1.3    |
| BeOS                | Amstrad CPC 464        |
| Commodore VIC-20    | Apple II               |
| Dragon 32           | Atari 800              |
| Hot Dog Stand       | BBC Micro              |
| Mac OS 8            | CGA                    |
| Mac OS X Aqua       | Commodore 128          |
| Macintosh 1984      | Commodore 64           |
| NeXTSTEP            | Commodore PET 2001     |
| OS/2 Warp           | IBM Mainframe 3279     |
| Plan 9              | MS-DOS                 |
| RISC OS             | MSX                    |
| SGI IRIX            | Norton Commander       |
| Sun OpenWindows     | Sinclair QL            |
| TI-99/4A            | Teletext               |
| Unix CDE            | Terminal               |
| Windows 2000        | Terminal Inverse       |
| Windows 3.1         | Turbo Pascal           |
| Windows 95 Classic  | Windows 95 Dark        |
| Windows 95 Normal   | Windows 95 Dark Normal |
| Windows 98          | Windows 98 Dark        |
| Windows XP          | ZX Spectrum Black      |
| ZX Spectrum         |                        |

## What's where

| Folder / file   | What it is                                                |
|-----------------|-----------------------------------------------------------|
| `themes/`       | **The themes** - one `.json` file per theme. This is all you normally touch. |
| `icon.png`      | Icon shown in VS Code's Extensions list                   |
| `package.json`  | Extension settings - the theme list updates itself        |
| `extension.js`, `src/` | The code for the optional CRT effects              |
| `scripts/`      | Helpers used by the commands below (no need to edit)      |
| `notes/`        | Old explanation notes and a code sample for testing colours |

The finished install file, `retro-computing-themes.vsix`, is saved one level up, in the
folder that contains this project folder.

## Old monitor (CRT) effects

Press **Ctrl+Shift+P** (**Cmd+Shift+P** on a Mac) and run either of these. Both are off to start with
and work with any theme:

- **Retro: Turn Scan Lines On or Off** draws faint lines behind your code.
- **Retro: Turn Text Glow On or Off** makes code glow. It only shows on dark themes.

To make the scan lines fainter or stronger, search for "scan line" in VS Code's settings.
The effects cover the code itself, not the side panel, the terminal or the empty space below the last line.

## Add a new theme

Run `npm install` first if you haven't already.

1. `npm run new-theme -- "Amiga Workbench"` makes a light starting theme
   (add `dark` on the end for a dark one).
2. Open the new file in `themes/` and change the colours.
3. Optional: press **F5** to preview it in a test window. Open `notes/test_theme.json` there to see lots of code colours at once.
4. `npm run release` - adds it to the list, builds the `.vsix` and installs it.
5. Reload VS Code (Ctrl+Shift+P > "Reload Window").

You can also just drop any theme `.json` file into `themes/` - `npm run release` picks it up.
A new theme's name in the theme picker comes from the `"name"` line inside the file.

## Change an existing theme

Edit its file in `themes/`, then `npm run release` and reload VS Code.

To rename it, change its `"label"` in `package.json`. Changing `"name"` in the theme file won't
rename a theme that's already in the list.

## Remove a theme

Delete its file from `themes/`, then `npm run release`.

## If something goes wrong

If a theme file has a typo, `npm run release` stops and tells you which file.
