# Book Mark

A simple bookmark manager built with **React**. Save links with a name, open
them in one click, and remove the ones you no longer need.

**Live demo:** https://rodionbm.github.io/book-mark/

## Features

- **Save a bookmark**: enter a name and a URL, then press **Enter** or click
  **Save**. You can type `example.com`; `https://` is added for you.
- **Validation**: invalid addresses and unsafe links (such as `javascript:`)
  are rejected with a message.
- **Open it**: click a bookmark to open the link in a new tab. Each bookmark
  shows a colored letter badge, its name and its domain.
- **Search**: once you have more than three bookmarks, a search box filters
  them by name or address.
- **Delete it**: click **×** next to a bookmark.
- **Saved automatically**: bookmarks are stored in your browser
  (`localStorage`), so they are still there after a reload.
- Clean, responsive design (white cards on a soft teal gradient, Inter font)
  that works on phones as well as desktops.

## Built with

- [React 19](https://react.dev) with the `useState` hook
- [Create React App](https://create-react-app.dev) (`react-scripts`)
- [gh-pages](https://www.npmjs.com/package/gh-pages) for deployment to GitHub Pages

## Project structure

```
src/App.js       the app: form, validation, bookmark list, saving
src/App.css      styles
src/App.test.js  tests
src/index.js     entry point that renders the app
public/          HTML template, favicon, icons and web app manifest
package.json   dependencies and npm scripts
```

## Run it locally

Requires [Node.js](https://nodejs.org).

```
git clone https://github.com/RodionBm/book-mark.git
cd book-mark
npm install
npm start
```

The app opens at http://localhost:3000 and reloads when you save changes.

## Available scripts

| Command | What it does |
|---|---|
| `npm start` | Runs the development server |
| `npm run build` | Creates an optimized production build in `build/` |
| `npm test` | Runs the tests in watch mode |
| `npm run deploy` | Builds the app and publishes it to GitHub Pages |

## Deploying to GitHub Pages

The live demo is served from the `gh-pages` branch. `package.json` already
contains the `homepage` and the deploy scripts, so publishing is one command:

```
npm run deploy
```

It builds the app and pushes the `build/` folder to the `gh-pages` branch.
