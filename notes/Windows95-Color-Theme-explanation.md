# Windows95-Color-Theme.json Explanation

This file defines the color theme for the "Windows 95 Classic" Visual Studio Code theme extension. It controls the appearance of the editor, workbench, and syntax highlighting to mimic the look and feel of Windows 95.

## Structure

- **$schema**: Points to the VS Code color theme schema for validation.
- **name**: The display name of the theme (should match the label in `package.json`).
- **colors**: Key-value pairs that define the colors for various UI elements in VS Code, such as backgrounds, foregrounds, borders, tabs, status bar, sidebar, and more.
- **tokenColors**: An array of rules for syntax highlighting. Each rule specifies a `scope` (what kind of code element it applies to) and `settings` (the color to use).

## Key Sections

### colors
- Controls the look of the VS Code interface (workbench, tabs, panels, status bar, etc.).
- Each property (e.g., `editor.background`, `tab.activeForeground`) sets a color for a specific UI part.
- Colors are in hex format (e.g., `#C0C0C0` for classic Win95 gray).

### tokenColors
- Controls syntax highlighting for code in the editor.
- Each object in the array targets a language element (like keywords, strings, comments) and assigns a color.
- Example: All keywords are dark blue, strings are dark red, comments are teal, etc.

## Notes
- The theme uses only valid JSON (no comments allowed in the final file).
- Some color properties may be deprecated or require transparency (alpha channel) for overlays and highlights.
- If you see errors about deprecated properties or non-transparent colors, refer to the [VS Code Theme Color Reference](https://code.visualstudio.com/api/references/theme-color) for updates.

## Customization
- You can adjust any color value to better match your preferences or the original Windows 95 palette.
- Add or remove `tokenColors` rules to fine-tune syntax highlighting for different languages.

## Usage
- This file is referenced in your extension's `package.json` under the `contributes.themes.path` property.
- When the theme is selected in VS Code, these colors and rules are applied to the editor and UI.
