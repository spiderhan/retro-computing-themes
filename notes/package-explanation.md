# How the `package.json` Works in a VS Code Theme Extension

This file is the manifest for your VS Code theme extension. It provides metadata and configuration so VS Code can recognize, install, and use your theme.

## Key Fields

- **name**: Unique, lowercase identifier for your extension.
- **displayName**: The name shown in the VS Code Extensions view.
- **description**: A short summary of your theme.
- **version**: The version of your extension (update this when you make changes).
- **publisher**: Your publisher name (often your GitHub username).
- **icon**: (Optional) Path to an icon file for your extension.
- **engines.vscode**: The minimum VS Code version required.
- **categories**: Classifies your extension ("Themes" for color themes).
- **contributes.themes**: Tells VS Code you are contributing a color theme. Includes:
  - **label**: Name shown in the theme picker.
  - **uiTheme**: Type of theme (`vs` for light, `vs-dark` for dark, `hc-black` for high contrast).
  - **path**: Path to your theme's color definition file (relative to `package.json`).

## Example

```json
{
  "name": "windows95-classic",
  "displayName": "Windows 95 Classic Theme",
  "description": "A VS Code color theme reminiscent of the classic Windows 95 interface.",
  "version": "1.0.0",
  "publisher": "YourName",
  "icon": "icon.png",
  "engines": { "vscode": "^1.60.0" },
  "categories": ["Themes"],
  "contributes": {
    "themes": [
      {
        "label": "Windows 95 Classic",
        "uiTheme": "vs",
        "path": "./themes/Windows95-Color-Theme.json"
      }
    ]
  }
}
```

## Usage
- VS Code reads this file to display your theme in the Extensions view and theme picker.
- The `themes` section links to your actual color theme JSON file.
- Update this file as you add features or make changes to your theme.
