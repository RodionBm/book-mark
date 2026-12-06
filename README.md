# Book Mark

A simple bookmark manager built with **React**. Save links with a name, open
them in one click, and remove the ones you no longer need.

🔗 **Live demo:** https://rodionbm.github.io/book-mark/

## Features

- **Save a bookmark**: enter a name and a URL, then click **Save**. Both
  fields are required.
- **Open it**: click a bookmark's name to open the link in a new tab.
- **Delete it**: click **×** next to a bookmark.

Bookmarks are kept in the page's memory only, so they are cleared when the
page is reloaded.

## Built with

- [React 19](https://react.dev) with the `useState` hook
- [Create React App](https://create-react-app.dev) (`react-scripts`)
- [gh-pages](https://www.npmjs.com/package/gh-pages) for deployment to GitHub Pages

## Project structure

```
src/index.js   the whole app: form, bookmark list, save/delete logic
public/        HTML template, favicon, icons and web app manifest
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

## Deploying to GitHub Pages

The live demo is served from the `gh-pages` branch. To set up deployment, add
these two entries to `package.json` once:

```json
"homepage": "https://rodionbm.github.io/book-mark",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Keep the existing scripts next to the two new ones. Then publish with:

```
npm run deploy
```
