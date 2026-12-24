# Retro Computing Themes

47 VS Code colour themes inspired by classic computers: home computers such as the
Commodore 64, ZX Spectrum and BBC Micro, desktops such as the Amiga, NeXTSTEP, Windows 95 and Mac OS,
and DOS and green-screen terminals.

| ![Commodore 64 theme](images/commodore-64.png) | ![BBC Micro theme](images/bbc-micro.png) |
|:---:|:---:|
| **Commodore 64** | **BBC Micro** |
| ![Atari 800 theme](images/atari-800.png) | ![Amiga Workbench 1.3 theme](images/amiga-workbench-1-3.png) |
| **Atari 800** | **Amiga Workbench 1.3** |
| ![Macintosh 1984 theme](images/macintosh-1984.png) | ![Turbo Pascal theme](images/turbo-pascal.png) |
| **Macintosh 1984** | **Turbo Pascal** |
| ![Windows 3.1 theme](images/windows-3-1.png) | ![Hot Dog Stand theme](images/hot-dog-stand.png) |
| **Windows 3.1** | **Hot Dog Stand** |

These are shown with their matching [retro fonts](#retro-fonts), which are optional.

## Install

1. Download [retro-computing-themes.vsix](https://github.com/spiderhan/retro-computing-themes/releases/latest/download/retro-computing-themes.vsix)
   from the [latest release](https://github.com/spiderhan/retro-computing-themes/releases/latest).
2. In VS Code's Extensions panel, click **...** > **Install from VSIX** and choose the file you downloaded.
3. Reload VS Code (Ctrl+Shift+P > "Reload Window", or Cmd+Shift+P on a Mac).

To update, do the same with the newer file.

### Build it yourself

You need [Node.js](https://nodejs.org) 22 or newer, and VS Code.

1. Download this project (green **Code** button on GitHub > **Download ZIP**, then unzip it) or clone it.
2. Open a terminal in the project folder and run:

   ```
   npm install
   npm run build
   npm run install-theme
   ```

3. Reload VS Code.

If the last command says `code` can't be found, use **Install from VSIX** as above. The file is
`retro-computing-themes.vsix`, in the folder that contains the project folder.

## Pick a theme

### The dashboard

Click the **Retro Themes** icon (a little computer) in the bar on the left of VS Code. It lists the themes
by type of computer: click one to use it, or click **Open dashboard with previews** at the top.
The dashboard also opens by itself the first time, and from **Ctrl+Shift+P** (**Cmd+Shift+P** on a Mac)
with **Retro: Open Theme Dashboard**.

![The dashboard, with the theme list on the left](images/dashboard.png)

The dashboard shows a preview of every theme. Click one to use it. The scan lines, text glow and matching
font are at the top, with a button to go back to the theme you had before.

While a retro theme is in use, the **Retro** button at the bottom right of VS Code opens it too.

### The theme list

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
| `extension.js`, `src/` | The code for the optional CRT effects and fonts    |
| `fonts/`        | The retro fonts, and who made them                        |
| `images/`       | The pictures in this README                               |
| `test/`         | Checks for the font commands - run them with `npm test`   |
| `scripts/`      | Helpers used by the commands below (no need to edit)      |
| `notes/`        | Old explanation notes and a code sample for testing colours |

The finished install file, `retro-computing-themes.vsix`, is saved one level up, in the
folder that contains this project folder.

## Old monitor (CRT) effects

![The Amber Terminal theme with scan lines and text glow on](images/amber-terminal.png)

Press **Ctrl+Shift+P** (**Cmd+Shift+P** on a Mac) and run either of these. Both are off to start with
and work with any theme:

- **Retro: Turn Scan Lines On or Off** draws faint lines behind your code.
- **Retro: Turn Text Glow On or Off** makes code glow. It only shows on dark themes.

To make the scan lines fainter or stronger, search for "scan line" in VS Code's settings.
The effects cover the code itself, not the side panel, the terminal or the empty space below the last line.

## Retro fonts

| Theme                                        | Font                                                 |
|----------------------------------------------|------------------------------------------------------|
| BBC Micro, Teletext                          | Bedstead, the Teletext (Mode 7) lettering            |
| Windows 3.1, 95, 98, Hot Dog Stand           | Fixedsys Excelsior, after the old Windows Fixedsys   |
| Commodore 64, Commodore 128                  | Sixtyfour, after the Commodore 64's lettering        |
| Amstrad CPC 464                              | Amstrad CPC 464, after the real one's lettering      |
| Atari 800                                    | Atari ASCII, after the Atari 8-bit lettering         |
| Atari ST                                     | Atarist, the Atari ST's high resolution lettering    |
| Apple II                                     | Apple II Reimagined, after the Apple II's lettering  |
| IBM Mainframe 3279                           | IBM 3270, after the IBM 3270 terminals               |
| ZX Spectrum, ZX Spectrum Black               | ZX Spectrum, a separate download                     |
| MSX                                          | MSX, a separate download                             |
| Amiga Workbench 1.3, 3.1                     | Workbench, after the Amiga's lettering               |
| Macintosh 1984, Mac OS 8                     | ProFont, based on the old Mac's Monaco font          |
| Terminal, Terminal Inverse, Amber Terminal   | VT323, after the VT320 terminal                      |
| MS-DOS, CGA, Norton Commander, Turbo Pascal  | Unscii, a mix of classic computer fonts              |
| Windows 2000, Windows XP                     | Lucida Console, which comes with Windows             |
| Mac OS X Aqua                                | Monaco, which comes with macOS                       |

1. Pick one of those themes, press **Ctrl+Shift+P** (**Cmd+Shift+P** on a Mac) and run
   **Retro: Use Matching Retro Font**.
2. First time with each font: click **Show font file** (or **Get the font** to download it),
   open the file and choose **Install**. Then quit and reopen VS Code.

**Retro: Switch Back to My Previous Font** undoes it. The font doesn't follow the theme by itself, so run
the first command again after changing theme. It changes your code and the terminal, not VS Code's menus.

The included fonts are free to share. See [fonts/README.md](fonts/README.md) for who made them.
To give another theme a font, edit `src/fonts.json`.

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

The dashboard shows it under "Other". To put it in a group and give it a year, add it to `src/catalogue.json`.

## Change an existing theme

Edit its file in `themes/`, then `npm run release` and reload VS Code.

To rename it, change its `"label"` in `package.json`. Changing `"name"` in the theme file won't
rename a theme that's already in the list.

## Remove a theme

Delete its file from `themes/`, then `npm run release`.

## If something goes wrong

If a theme file has a typo, `npm run release` stops and tells you which file.
