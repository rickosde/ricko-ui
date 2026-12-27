# Ricko UI

A collection of dependency-free, copy-ready UI components built with vanilla HTML, CSS and JavaScript.

**Documentation:** https://rickosde.github.io/ricko-ui/ (available after GitHub Pages is enabled)

## Features

- 15 components with interactive examples.
- Separate HTML, CSS and JavaScript source tabs.
- Copy-to-clipboard, searchable navigation and deep links.
- Light and dark themes, responsive layout and keyboard navigation.
- No build step, frameworks, external fonts or runtime dependencies.

## Starter template and examples

- [Starter template](https://rickosde.github.io/ricko-ui/#starter): choose the three-file browser starter or the dependency-free Node.js / npm starter with development server, build and preview commands.
- [Project workspace](https://rickosde.github.io/ricko-ui/#workspace-example): all 15 components connected in one interactive, locally stored project manager.

## Use a component

Open the documentation and copy the HTML, CSS and JavaScript (if required).
Each component is also available as a self-contained standalone demo in `components/<name>.html`.

The CSS includes optional theme variables. If combining components, keep only one copy of the shared `:root` and dark theme token definitions. Ensure IDs in repeated components are unique. Interactive components include basic behavior; connect their actions to your own application.

## Run locally

Open `index.html` in your browser, or serve the project with a static server:

```sh
python -m http.server 8000
```

Open http://localhost:8000.

## Deploy to GitHub Pages

1. Create a public repository named `ricko-ui` under `rickosde`.
2. Upload the contents of the project folder to the repository root.
3. In repository Settings → Pages, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Once deployed, visit the documentation URL above.

All links to project assets are relative, so deployment works under a GitHub Pages project subpath.

## Project structure

```
index.html
assets/
  docs.css
  docs.js
  components.js
  favicon.svg
components/
  <component>.html
starter/
  index.html
  style.css
  script.js
  Ricko-UI-Starter.zip
  Ricko-UI-Starter-NPM.zip
  package.json
  tools.mjs
  README-npm.md
examples/
  index.html
  style.css
  script.js
  Ricko-UI-Workspace.zip
```

The documentation previews and source tabs use the same component definitions in `assets/components.js`. Standalone examples include their HTML, CSS and JavaScript inline for easy viewing and reuse.

## License

MIT — see LICENSE.
