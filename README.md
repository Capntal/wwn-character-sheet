# Worlds Without Number Character Sheet

A browser-based character sheet for **Worlds Without Number**. Create a character, keep its details and progression together, and export a JSON backup when you need one.

**[Open the character sheet](https://capntal.github.io/wwn-character-sheet/)**

## Features

- Organize character details, attributes, class, skills, and foci across dedicated tabs.
- Track level advancement, hit points, experience, and character choices.
- Manage combat statistics, weapons, inventory, currency, and encumbrance.
- Keep magic traditions, spells, arts, and effort in one place.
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

The site is deployed to GitHub Pages by the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) when changes are pushed to `main`. To deploy from your own fork, enable **Settings → Pages → Build and deployment → Source → GitHub Actions**. The Vite base path is set for this repository's Pages site during Actions builds.

## Disclaimer

This is an unofficial fan-made tool. It is not affiliated with or endorsed by the creators or publisher of *Worlds Without Number*.
