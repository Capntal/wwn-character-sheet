# Worlds Without Number Character Sheet

A browser-based character sheet for **Worlds Without Number**. Create a character, keep its details and progression together, and export a JSON backup when you need one.

**[Open the character sheet](https://capntal.github.io/wwn-character-sheet/)**

## Features

- Organize character details, attributes, class, skills, and foci across dedicated tabs.
- Track level advancement, hit points, experience, and character choices.
- Manage combat statistics, weapons, inventory, currency, and encumbrance.
- Edit spells and arts, manage prepared spells, and track traditions and effort in the Magic tab.
- Save and load multiple characters in your browser, with periodic autosave and restore.
- Import and export characters as JSON files for backup or transfer.

## Your Data

Character saves and autosaves are stored in the browser's local storage on your device. They are not synced between browsers or devices. Export a character to JSON to keep a backup or move it elsewhere.

## Run Locally

Requires Node.js and npm.

```sh
npm ci
npm run dev
```

To create and preview a production build:

```sh
npm run build
npm run preview
```

## Deployment

To publish the production build to the `gh-pages` branch, run:

```sh
npm run deploy
```

This command builds the app and publishes the contents of `dist`. In the repository settings, set **Pages → Build and deployment → Source** to **Deploy from a branch**, then select `gh-pages` and the `/(root)` folder. The deploy command requires an authenticated Git remote with permission to push to the repository. When deploying a fork, update the Vite base path in `vite.config.js` to match its repository name.

## Disclaimer

This is an unofficial fan-made tool. It is not affiliated with or endorsed by the creators or publisher of *Worlds Without Number*.
