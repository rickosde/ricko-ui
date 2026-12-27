'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const components = window.RICKO_COMPONENTS;
const starterFiles = {"index.html":"<!doctype html>\n<html lang=\"en\" data-theme=\"dark\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"A new website built with Ricko UI.\">\n  <title>My website</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n  <script defer src=\"script.js\"></script>\n</head>\n<body>\n  <header class=\"site-header\">\n    <a class=\"brand\" href=\"#\">My website</a>\n    <button class=\"button button-outline\" id=\"theme-toggle\" type=\"button\" aria-pressed=\"false\">Dark mode</button>\n  </header>\n  <main class=\"container\">\n    <section class=\"intro\">\n      <h1>Build something great.</h1>\n      <p>Your new project starts here. Add components from Ricko UI and make it your own.</p>\n      <a class=\"button\" href=\"https://rickosde.github.io/ricko-ui/#components\">Browse components</a>\n    </section>\n  </main>\n  <footer class=\"site-footer\">Built with Ricko UI</footer>\n</body>\n</html>\n","style.css":":root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n  font-family: Arial, Helvetica, sans-serif;\n  line-height: 1.6;\n}\n\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n  background: var(--rk-background);\n  color: var(--rk-text);\n}\n\na { color: inherit; }\nbutton, input, select, textarea { font: inherit; }\nbutton { cursor: pointer; }\n:focus-visible { outline: 2px solid var(--rk-accent); outline-offset: 3px; }\n\n.site-header, .site-footer {\n  padding: 18px max(20px, calc((100% - 1040px) / 2));\n}\n.site-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  border-bottom: 1px solid var(--rk-border);\n}\n.brand { font-weight: 700; text-decoration: none; }\n.container { width: min(1040px, calc(100% - 40px)); margin: 0 auto; flex: 1; }\n.intro { padding: clamp(48px, 12vw, 140px) 0; max-width: 640px; }\n.intro h1 { font-size: clamp(32px, 5vw, 62px); line-height: 1.1; letter-spacing: -.05em; margin: 0; }\n.intro p { color: var(--rk-muted); margin: 18px 0 24px; }\n.button {\n  display: inline-flex; align-items: center; justify-content: center;\n  padding: 10px 16px; border: 1px solid var(--rk-accent); border-radius: 6px;\n  background: var(--rk-accent); color: var(--rk-on-accent);\n  font-weight: 600; text-decoration: none;\n}\n.button-outline { background: transparent; color: var(--rk-text); border-color: var(--rk-border); }\n.button:hover { filter: brightness(.9); }\n.site-footer { border-top: 1px solid var(--rk-border); color: var(--rk-muted); font-size: 13px; }\n","script.js":"const root = document.documentElement;\nconst themeToggle = document.querySelector('#theme-toggle');\n\nfunction setTheme(theme) {\n  root.dataset.theme = theme;\n  themeToggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';\n  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));\n}\n\nlet savedTheme;\ntry {\n  savedTheme = localStorage.getItem('ricko-starter-theme');\n} catch {}\n\nsetTheme(savedTheme === 'dark' || savedTheme === 'light'\n  ? savedTheme\n  : 'dark');\n\nthemeToggle.addEventListener('click', () => {\n  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';\n  setTheme(next);\n  try {\n    localStorage.setItem('ricko-starter-theme', next);\n  } catch {}\n});\n"};
const guides = [
  { id: 'introduction', title: 'Introduction', category: 'Getting started', summary: 'What Ricko UI is and how to get started.', icon: 'book' },
  { id: 'installation', title: 'Installation', category: 'Getting started', summary: 'Add copy-ready components to your project.', icon: 'terminal' },
  { id: 'theming', title: 'Theming', category: 'Getting started', summary: 'Customize colors and light or dark mode.', icon: 'palette' },
  { id: 'components', title: 'All components', category: 'Getting started', summary: 'Browse the full component collection.', icon: 'grid' },
  { id: 'starter', title: 'Starter template', category: 'Getting started', summary: 'Download a ready-to-use HTML, CSS and JavaScript project.', icon: 'file' },
  { id: 'workspace-example', title: 'Project workspace', category: 'Examples', summary: 'See all 15 components working together in a complete application.', icon: 'grid' }
];
const pages = [...guides, ...components];
const shapes = {
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  moon:'<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  github:'<path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 6a4.4 4.4 0 0 0-.1-3.6s-1-.3-3.5 1.3a12 12 0 0 0-6.3 0C6.1 2.1 5 2.4 5 2.4A4.4 4.4 0 0 0 4.9 6a4.7 4.7 0 0 0-1.3 3.6c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 8.3 18v3.3"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  book:'<path d="M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3zM12 6v15"/>',
  terminal:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
  palette:'<path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.5-3.3 1 1 0 0 1 .8-1.7H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10Z"/><circle cx="7.5" cy="11" r=".8"/><circle cx="11" cy="7" r=".8"/><circle cx="16" cy="8" r=".8"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back:'<path d="M20 12H5m6-6-6 6 6 6"/>',
  chevron:'<path d="m9 6 6 6-6 6"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  external:'<path d="M13 5h6v6m0-6-9 9M9 5H5v14h14v-4"/>',
  file:'<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 12h6m-6 4h6"/>',
  component:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16"/>'
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(shapes[name]||shapes.component)+'</svg>';
const esc = value => String(value).replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
let current = 'introduction', searchIndex = 0, searchMatches = [], selectedTab = 'preview';
const main = $('#main');
const searchDialog = $('#search-dialog');
const github = 'https://github.com/rickosde/ricko-ui';

function themeUI() {
  const dark = document.documentElement.dataset.theme === 'dark';
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon');
  $('#theme').setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
function toggleTheme() {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('ricko-ui-theme', theme); } catch {}
  themeUI();
  if (selectedTab === 'preview' && components.some(c => c.id === current)) drawTab('preview');
}
function buildNav() {
  const groups = [...new Set(pages.map(p => p.category))];
  $('#navigation').innerHTML = groups.map(group => '<div class="nav-group"><p class="nav-title">'+esc(group)+'</p>'+pages.filter(p=>p.category===group).map(p=>'<a class="nav-link" href="#'+p.id+'" '+(current===p.id?'aria-current="page"':'')+'>'+ (p.icon?icon(p.icon):'') +esc(p.title)+'</a>').join('')+'</div>').join('');
}
function crumb(page) {
  return '<div class="breadcrumb"><a href="#introduction">Docs</a>'+icon('chevron')+'<span>'+esc(page.category)+'</span>'+icon('chevron')+'<span>'+esc(page.title)+'</span></div>';
}
function linkCard(p) {
  return '<a class="link-card" href="#'+p.id+'"><div class="mini-row"><h3>'+esc(p.title)+'</h3>'+icon('arrow')+'</div><p>'+esc(p.summary)+'</p></a>';
}
function home() {
  return '<div class="breadcrumb"><span>Documentation</span>'+icon('chevron')+'<span>Introduction</span></div>'+
  '<h1>Build with the web.<br><span class="hero-accent">Not a framework.</span></h1><p class="lead">A collection of practical, copy-ready interface components written in plain HTML, CSS and JavaScript. Take the code, make it yours, and ship.</p>'+
  '<div class="hero-actions"><a class="primary" href="#components">Browse components '+icon('arrow')+'</a><a class="secondary" href="'+github+'" target="_blank" rel="noopener noreferrer">'+icon('github')+' View on GitHub</a></div>'+
  '<div class="hero-demo"><div class="demo-top"><span>Component preview</span><span>HTML / CSS / JS</span></div><div class="demo-canvas">'+
  '<form class="mini-card" id="home-demo-form"><h3>Invite a teammate</h3><span class="small">Give someone access to your project.</span><label for="demo-email" style="margin-top:15px">Email address</label><input id="demo-email" class="demo-input" type="email" placeholder="name@example.com" required><button class="primary" type="submit">Send invitation '+icon('arrow')+'</button><p class="small" id="home-demo-status" role="status" style="margin-top:6px"></p></form>'+
  '<div class="mini-stack"><div class="mini-card"><div class="mini-row"><h3>Project status</h3><span class="status-pill">Active</span></div><span class="small">Implementation progress</span><div class="demo-progress" role="progressbar" aria-label="Implementation progress" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100"><i></i></div><span class="small">72% complete</span></div><div class="mini-card mini-row"><div><h3 style="font-size:14px">Notifications</h3><span class="small">Email updates</span></div><input type="checkbox" class="home-switch" role="switch" aria-label="Email updates" checked></div></div></div></div>'+
  '<section id="getting-started"><h2>Getting started</h2><p class="section-copy">Everything you need to use Ricko UI in your next project.</p><div class="card-grid">'+guides.slice(1).map(p=>'<a class="link-card" href="#'+p.id+'"><div class="card-icon">'+icon(p.icon)+'</div><div class="mini-row"><h3>'+p.title+'</h3>'+icon('arrow')+'</div><p>'+esc(p.summary)+'</p></a>').join('')+'<a class="link-card" href="'+github+'" target="_blank" rel="noopener noreferrer"><div class="card-icon">'+icon('github')+'</div><div class="mini-row"><h3>Source code</h3>'+icon('external')+'</div><p>Explore the project on GitHub.</p></a></div></section>'+
  '<section id="popular"><h2>Explore components</h2><div class="component-list">'+['button','input','dialog','toast'].map(id=>linkCard(components.find(c=>c.id===id))).join('')+'</div></section>';
}
function codeBlock(label, code) {
  const id='code-'+Math.random().toString(36).slice(2);
  return '<div class="code-block"><div class="code-header"><span>'+esc(label)+'</span><button class="copy" data-copy-id="'+id+'">'+icon('copy')+' Copy</button></div><pre><code id="'+id+'">'+esc(code)+'</code></pre></div>';
}
function installation() {
  return '<h1 class="component-title">Installation</h1><p class="lead">No installation command. No package manager. Ricko UI is designed to be copied into an existing website.</p>'+
  '<section id="copy"><h2>1. Copy a component</h2><p class="section-copy">Open a component and copy the HTML, CSS and JavaScript tabs. Components that do not need JavaScript have an empty JS tab.</p><a class="secondary" href="#button">Try Button '+icon('arrow')+'</a></section>'+
  '<section id="connect"><h2>2. Connect your files</h2><p class="section-copy">Place the HTML inside your page, add the CSS to your stylesheet, and put the JavaScript after the markup or load it with defer.</p>'+
  codeBlock('index.html','<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <link rel="stylesheet" href="style.css">\n  <script defer src="script.js"><\/script>\n</head>\n<body>\n  <button class="rk-button" type="button">Continue</button>\n</body>\n</html>')+'</section>'+
  '<section id="customize"><h2>3. Customize</h2><p class="section-copy">The CSS uses prefixed class names and optional shared theme tokens. Copy the tokens once if you use multiple components, then change them to match your own application. Give repeated instances unique IDs.</p></section>'+
  '<div class="callout">Every component also has a standalone example inside the repository at <code>components/&lt;name&gt;.html</code>.</div>';
}
function theming() {
  return '<h1 class="component-title">Theming</h1><p class="lead">Make Ricko UI match your project by editing a handful of CSS custom properties.</p>'+
  '<section id="tokens"><h2>Theme tokens</h2><p class="section-copy">Each component includes the same optional token definitions. Keep one copy in your application and customize the values below.</p>'+codeBlock('theme.css',components[0].css.split('.rk-button-row')[0].trim())+'</section>'+
  '<section id="dark-mode"><h2>Dark mode</h2><p class="section-copy">Set the data-theme attribute on the document element to activate dark mode.</p>'+codeBlock('JavaScript','document.documentElement.dataset.theme = "dark";\n\n// Return to light mode:\ndocument.documentElement.dataset.theme = "light";')+'</section>'+
  '<section id="accessibility"><h2>Accessibility</h2><p class="section-copy">When changing colors, check text contrast and keep visible focus indicators. Test interactive components with keyboard navigation and a screen reader in your own application.</p></section>';
}
let starterMode = 'static';
const npmStarterFiles = {"package.json": "{\n  \"name\": \"ricko-ui-starter\",\n  \"version\": \"1.0.0\",\n  \"private\": true,\n  \"engines\": { \"node\": \">=22\" },\n  \"scripts\": {\n    \"dev\": \"node tools.mjs dev\",\n    \"start\": \"node tools.mjs dev\",\n    \"build\": \"node tools.mjs build\",\n    \"preview\": \"node tools.mjs preview\"\n  }\n}\n", "tools.mjs": "import http from 'node:http';\nimport path from 'node:path';\nimport { fileURLToPath } from 'node:url';\nimport { createReadStream } from 'node:fs';\nimport { copyFile, mkdir, readdir, realpath, rm, stat } from 'node:fs/promises';\n\nconst root = path.dirname(fileURLToPath(import.meta.url));\nconst dist = path.join(root, 'dist');\nconst mime = {\n  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',\n  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',\n  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',\n  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',\n  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif',\n  '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',\n  '.txt': 'text/plain; charset=utf-8', '.mp4': 'video/mp4',\n  '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.pdf': 'application/pdf'\n};\n\nconst ignored = new Set(['dist', 'node_modules', 'tools.mjs', 'package.json', 'package-lock.json']);\nconst allowed = relative => relative.split(path.sep).every(part => !part.startsWith('.') && !ignored.has(part));\nconst webFile = relative => allowed(relative) && Object.hasOwn(mime, path.extname(relative).toLowerCase());\n\nasync function copyWebFiles(source, target, prefix = '') {\n  await mkdir(target, { recursive: true });\n  for (const entry of await readdir(source, { withFileTypes: true })) {\n    const relative = path.join(prefix, entry.name);\n    if (!allowed(relative)) continue;\n    const from = path.join(source, entry.name);\n    const to = path.join(target, entry.name);\n    if (entry.isDirectory()) await copyWebFiles(from, to, relative);\n    else if (entry.isFile() && webFile(relative)) await copyFile(from, to);\n  }\n}\n\nasync function serve(directory, port) {\n  const base = await realpath(directory);\n  const server = http.createServer(async (req, res) => {\n    try {\n      if (!['GET', 'HEAD'].includes(req.method)) {\n        res.writeHead(405, { Allow: 'GET, HEAD' }).end();\n        return;\n      }\n      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);\n      const relative = pathname.replace(/^\\/+/, '');\n      const requested = path.resolve(base, relative || 'index.html');\n      let file = await realpath(requested);\n      if (file !== base && !file.startsWith(base + path.sep)) throw new Error('Invalid path');\n      if ((await stat(file)).isDirectory()) file = await realpath(path.join(file, 'index.html'));\n      const local = path.relative(base, file);\n      if (!file.startsWith(base + path.sep) || !webFile(local)) throw new Error('Invalid file');\n      const info = await stat(file);\n      if (!info.isFile()) throw new Error('Not a file');\n      res.writeHead(200, {\n        'Content-Type': mime[path.extname(file).toLowerCase()],\n        'Content-Length': info.size,\n        'Cache-Control': 'no-store',\n        'X-Content-Type-Options': 'nosniff'\n      });\n      if (req.method === 'HEAD') res.end();\n      else createReadStream(file).on('error', () => res.destroy()).pipe(res);\n    } catch {\n      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');\n    }\n  });\n  server.listen(port, '127.0.0.1', () => console.log('Ricko UI: http://127.0.0.1:' + port));\n}\n\nconst command = process.argv[2] || 'dev';\nif (command === 'build') {\n  await rm(dist, { recursive: true, force: true });\n  await copyWebFiles(root, dist);\n  await stat(path.join(dist, 'index.html'));\n  console.log('Built static website in dist/');\n} else if (command === 'dev' || command === 'preview') {\n  const port = Number(process.env.PORT || (command === 'preview' ? 4173 : 5173));\n  await serve(command === 'preview' ? dist : root, port);\n} else {\n  console.error('Use npm run dev, npm run build or npm run preview.');\n  process.exitCode = 1;\n}\n"};
function starterPage() {
  const npm = starterMode === 'npm';
  const descriptions = {
    'index.html': 'The main page, connected to the stylesheet and deferred JavaScript. Includes the site header, main content and footer.',
    'style.css': 'A responsive foundation with theme tokens, a CSS reset, button styles and light and dark mode.',
    'script.js': 'A small theme controller with saved preferences. Add your own JavaScript below it.',
    'package.json': 'npm scripts for development, building and previewing the static site. No external dependencies.',
    'tools.mjs': 'A local development server and static build tool using only built-in Node.js modules.'
  };
  const files = npm ? {...starterFiles, ...npmStarterFiles} : starterFiles;
  const archive = npm ? 'Ricko-UI-Starter-NPM.zip' : 'Ricko-UI-Starter.zip';
  const structure = npm
    ? 'my-project/\n├── index.html\n├── style.css\n├── script.js\n├── package.json\n├── tools.mjs\n├── README.md\n└── .gitignore'
    : 'my-project/\n├── index.html\n├── style.css\n└── script.js';
  return '<h1 class="component-title">Starter template</h1><p class="lead">Start your next website with Ricko UI. Choose a simple browser-ready project or a Node.js / npm workflow. Both include the same responsive layout and working theme toggle.</p>'+
    '<div class="starter-modes" role="group" aria-label="Starter template mode">'+
      '<button type="button" class="starter-mode" data-starter-mode="static" aria-pressed="'+(!npm)+'"><strong>HTML / CSS / JS</strong><span>No Node.js required</span></button>'+
      '<button type="button" class="starter-mode" data-starter-mode="npm" aria-pressed="'+npm+'"><strong>Node.js / npm</strong><span>Development server and build</span></button>'+
    '</div>'+
    '<div class="hero-actions"><a class="primary" href="starter/'+archive+'" download>Download ZIP '+icon('arrow')+'</a><a class="secondary" href="starter/index.html" target="_blank" rel="noopener">Live preview '+icon('external')+'</a></div>'+
    '<section id="structure"><h2>Project structure</h2><p class="section-copy">'+(npm?'Extract the archive into a new folder. Node.js 22 or newer is required.':'Extract the archive into a new folder. Open index.html in your browser and start editing.')+'</p>'+codeBlock('Project files',structure)+'</section>'+
    (npm?'<section id="npm-setup"><h2>Run locally</h2><p class="section-copy">Open a terminal in your project folder. Install and start the development server, then visit <a href="http://127.0.0.1:5173" target="_blank" rel="noopener">http://127.0.0.1:5173</a>. Refresh after making changes.</p>'+codeBlock('Terminal','npm install\nnpm run dev')+'<h3>Build and preview</h3><p class="section-copy">Create the static dist folder and preview it at http://127.0.0.1:4173. Deploy the contents of dist to GitHub Pages.</p>'+codeBlock('Terminal','npm run build\nnpm run preview')+'</section>':'')+
    Object.keys(files).map(name=>'<section id="'+name.replace('.','-')+'"><div class="file-title"><h2>'+esc(name)+'</h2><a class="secondary small-download" href="starter/'+name+'" download>Download '+icon('arrow')+'</a></div><p class="section-copy">'+esc(descriptions[name])+'</p>'+codeBlock(name,files[name])+'</section>').join('')+
    '<div class="callout">'+(npm?'The npm starter uses Node.js built-in modules only. No packages or frameworks are required.':'The starter has no dependencies. Open the HTML file directly in your browser.')+' Add any component by copying its HTML and CSS, plus its JavaScript if it requires behavior.</div>';
}
function workspaceExamplePage() {
  return '<h1 class="component-title">Project workspace</h1><p class="lead">A practical example of all 15 Ricko UI components working together. Create projects, update their status, filter the table and customize the workspace.</p>'+
    '<div class="hero-actions"><a class="primary" href="examples/index.html" target="_blank" rel="noopener">Open full example '+icon('external')+'</a><a class="secondary" href="examples/Ricko-UI-Workspace.zip" download>Download source '+icon('arrow')+'</a></div>'+
    '<section id="live-example"><h2>Interactive example</h2><p class="section-copy">This is a live application, not a screenshot. Try adding a project or changing a preference.</p><div class="example-frame-wrap"><iframe class="example-app" title="Ricko UI project workspace" src="examples/index.html"></iframe></div></section>'+
    '<section id="components-used"><h2>Components used</h2><div class="component-list">'+components.map(linkCard).join('')+'</div></section>'+
    '<section id="how-it-works"><h2>How it works</h2><ul class="notes"><li>The project form uses Input, Select, Dialog and Button.</li><li>Filters, Tabs, Dropdown and Checkbox update the Table.</li><li>Card, Badge, Progress and Alert reflect project state.</li><li>Switch and Checkbox change preferences; Toast confirms updates, and Accordion provides help.</li></ul><p class="section-copy">State stays in your browser using localStorage. No backend, account or external dependencies are required.</p></section>';
}
function catalog() {
  return '<h1 class="component-title">Components</h1><p class="lead">Browse '+components.length+' dependency-free components. Each includes a live example and its complete source code.</p>'+[...new Set(components.map(c=>c.category))].map(group=>'<section id="'+group.toLowerCase().replaceAll(' ','-')+'"><h2>'+esc(group)+'</h2><div class="component-list">'+components.filter(c=>c.category===group).map(linkCard).join('')+'</div></section>').join('');
}
function componentPage(c) {
  return '<h1 class="component-title">'+esc(c.title)+'</h1><p class="lead">'+esc(c.summary)+'</p><section id="example"><div class="preview-panel"><div class="preview-toolbar"><div class="tabs" role="tablist" aria-label="Component example">'+['preview','html','css','js'].map(k=>'<button class="tab" id="tab-'+k+'" role="tab" aria-controls="example-content" data-tab="'+k+'" aria-selected="'+(k==='preview')+'" tabindex="'+(k==='preview'?0:-1)+'">'+(k==='preview'?'Preview':k.toUpperCase())+'</button>').join('')+'</div><button id="copy-code" class="copy" hidden>'+icon('copy')+'<span class="copy-text"> Copy code</span></button></div><div id="example-content" role="tabpanel" aria-labelledby="tab-preview"></div></div></section>'+
  '<section id="usage"><h2>Usage</h2><p class="section-copy">Copy the HTML into your page and add the CSS to your stylesheet. '+(c.js?'Include the JavaScript after the markup or use a deferred script.':'No JavaScript is required for this component.')+'</p><a class="secondary" href="components/'+c.id+'.html" target="_blank" rel="noopener">Standalone example '+icon('external')+'</a></section>'+
  (c.notes.length?'<section id="notes"><h2>Implementation notes</h2><ul class="notes">'+c.notes.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul></section>':'');
}
function drawTab(tab) {
  const c=components.find(c=>c.id===current);
  if (!c) return;
  selectedTab=tab;
  document.querySelectorAll('.tab').forEach(t=>{const active=t.dataset.tab===tab;t.setAttribute('aria-selected',active);t.tabIndex=active?0:-1;});
  const pane=$('#example-content'); pane.setAttribute('aria-labelledby','tab-'+tab);
  const copy=$('#copy-code'); copy.hidden=tab==='preview'||!c[tab]; copy.style.display=copy.hidden?'none':'flex';
  if(tab==='preview') {
    const frame=document.createElement('iframe');
    frame.className='preview-frame'; frame.title=c.title+' interactive example'; frame.style.height=c.height+'px'; frame.setAttribute('sandbox','allow-scripts');
    const isDropdown=c.id==='dropdown';
    frame.srcdoc='<!doctype html><html lang="en" data-theme="'+document.documentElement.dataset.theme+'"><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+c.css+'*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:'+ (isDropdown?'start center':'center') +';padding:'+ (isDropdown?'45px 20px':'20px') +';background:var(--rk-surface);color:var(--rk-text);font:14px/1.5 system-ui,sans-serif}</style></head><body>'+c.html+(c.js?'<script>'+c.js+'<\/script>':'')+'</body></html>';
    pane.replaceChildren(frame);
  } else {
    const pre=document.createElement('pre'), code=document.createElement('code');
    code.textContent=c[tab]||'No JavaScript required.';
    pre.append(code);
    const wrap=document.createElement('div');wrap.className='code-wrap';wrap.append(pre);pane.replaceChildren(wrap);
  }
}
function render(keepScroll = false) {
  const id=location.hash.slice(1).split('/')[0]||'introduction';
  const page=pages.find(p=>p.id===id)||pages[0];
  current=page.id; selectedTab='preview';
  document.title=page.title+' — Ricko UI';
  buildNav();
  let body=page.id==='introduction'?home():crumb(page)+(page.id==='installation'?installation():page.id==='theming'?theming():page.id==='components'?catalog():page.id==='starter'?starterPage():page.id==='workspace-example'?workspaceExamplePage():componentPage(page));
  const index=pages.indexOf(page), prev=pages[index-1], next=pages[index+1];
  body+='<div class="pager">'+(prev?'<a href="#'+prev.id+'">'+icon('back')+esc(prev.title)+'</a>':'<span></span>')+(next?'<a href="#'+next.id+'">'+esc(next.title)+icon('arrow')+'</a>':'')+'</div><footer class="footer">Ricko UI · Built for the open web. <a href="'+github+'" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="mailto:kontakt@rickodevelopment.dk">Contact</a></footer>';
  main.innerHTML=body;
  const sections=[...main.querySelectorAll('section[id]')];
  $('#outline').innerHTML='<strong>On this page</strong>'+sections.map(s=>'<a href="#'+page.id+'/'+s.id+'" data-section="'+s.id+'">'+esc(s.querySelector('h2')?.textContent||'Example')+'</a>').join('');
  if(components.includes(page)) drawTab('preview');
  if(page.id==='introduction') $('#home-demo-form').addEventListener('submit',e=>{e.preventDefault();$('#home-demo-status').textContent='Demo only — invitation not sent.';});
  setMenu(false);
  const anchor=location.hash.slice(1).split('/')[1];
  if(!keepScroll){
    if(anchor&&document.getElementById(anchor)) document.getElementById(anchor).scrollIntoView();
    else window.scrollTo(0,0);
  }
}
function setMenu(open) {
  $('#sidebar').classList.toggle('open',open);
  $('#scrim').hidden=!open;
  $('#menu').setAttribute('aria-expanded',String(open));
}
async function copyText(value,button) {
  let ok=false;
  try { await navigator.clipboard.writeText(value);ok=true; } catch {
    const area=document.createElement('textarea');area.value=value;area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();
    try {ok=document.execCommand('copy');} catch {} finally {area.remove();button.focus();}
  }
  const old=button.innerHTML;button.innerHTML=icon(ok?'check':'copy')+(ok?' Copied':' Copy failed');$('#announcement').textContent=ok?'Code copied to clipboard.':'Copy failed. Select the code manually.';
  setTimeout(()=>{if(button.isConnected)button.innerHTML=old;},1300);
}
main.addEventListener('click',e=>{
  const mode=e.target.closest('[data-starter-mode]');
  if(mode && current==='starter' && ['static','npm'].includes(mode.dataset.starterMode)){
    if(starterMode!==mode.dataset.starterMode){
      starterMode=mode.dataset.starterMode;
      render(true);
      main.querySelector('[data-starter-mode="'+starterMode+'"]').focus({preventScroll:true});
    }
    return;
  }
  const tab=e.target.closest('[data-tab]');if(tab)drawTab(tab.dataset.tab);
  const code=e.target.closest('[data-copy-id]');if(code)copyText(document.getElementById(code.dataset.copyId).textContent,code);
  const copy=e.target.closest('#copy-code');if(copy){const c=components.find(c=>c.id===current);if(c&&c[selectedTab])copyText(c[selectedTab],copy);}
});
main.addEventListener('keydown',e=>{
  const tab=e.target.closest('[data-tab]');if(!tab)return;
  const tabs=[...main.querySelectorAll('[data-tab]')], i=tabs.indexOf(tab);
  const target={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i-1+tabs.length)%tabs.length,Home:0,End:tabs.length-1}[e.key];
  if(target!==undefined){e.preventDefault();drawTab(tabs[target].dataset.tab);tabs[target].focus();}
});
function searchRender() {
  const query=$('#search-input').value.trim().toLowerCase();
  searchMatches=pages.filter(p=>query.split(/\s+/).every(word=>(p.title+' '+p.category+' '+p.summary).toLowerCase().includes(word)));
  searchIndex=0;
  $('#search-results').innerHTML=searchMatches.length?searchMatches.map((p,i)=>'<button type="button" class="search-result '+(i===0?'selected':'')+'" data-index="'+i+'">'+icon(p.icon||'component')+'<span><strong>'+esc(p.title)+'</strong><small>'+esc(p.category)+'</small></span>'+icon('arrow')+'</button>').join(''):'<p class="empty">No results found.</p>';
}
function openSearch(){ if(!searchDialog.open){searchDialog.showModal();$('#search-input').value='';searchRender();$('#search-input').focus();} }
function chooseSearch(i){if(!searchMatches[i])return;searchDialog.close();location.hash=searchMatches[i].id;}
$('#search-input').addEventListener('input',searchRender);
$('#search-results').addEventListener('click',e=>{const button=e.target.closest('[data-index]');if(button)chooseSearch(Number(button.dataset.index));});
searchDialog.addEventListener('keydown',e=>{
  if(!searchMatches.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();searchIndex=(searchIndex+(e.key==='ArrowDown'?1:-1)+searchMatches.length)%searchMatches.length;
    const buttons=[...$('#search-results').children];buttons.forEach((b,i)=>b.classList.toggle('selected',i===searchIndex));buttons[searchIndex].scrollIntoView({block:'nearest'});
  }else if(e.key==='Enter'&&e.target===$('#search-input')){e.preventDefault();chooseSearch(searchIndex);}
});
searchDialog.addEventListener('click',e=>{if(e.target===searchDialog)searchDialog.close();});
$('#search-open').addEventListener('click',openSearch);
$('#search-close').addEventListener('click',()=>searchDialog.close());
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}if(e.key==='Escape')setMenu(false);});
$('#menu').addEventListener('click',()=>setMenu(!$('#sidebar').classList.contains('open')));
$('#scrim').addEventListener('click',()=>setMenu(false));
$('#theme').addEventListener('click',toggleTheme);
$('#search-icon').innerHTML=icon('search');
$('#dialog-search-icon').innerHTML=icon('search');
$('#github-icon').innerHTML=icon('github');
$('#menu').innerHTML=icon('menu');
window.addEventListener('hashchange',()=>{const id=location.hash.slice(1).split('/')[0];if(id===current&&location.hash.includes('/')){document.getElementById(location.hash.split('/')[1])?.scrollIntoView();}else{render();main.focus({preventScroll:true});}});
themeUI();render();

