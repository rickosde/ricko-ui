window.RICKO_COMPONENTS = [
  {
    "id": "button",
    "title": "Button",
    "category": "Actions",
    "summary": "Trigger an action with clear visual hierarchy.",
    "html": "<div class=\"rk-button-row\">\n  <button class=\"rk-button\" type=\"button\">Continue</button>\n  <button class=\"rk-button rk-button-outline\" type=\"button\">Cancel</button>\n  <button class=\"rk-button\" type=\"button\" disabled>Disabled</button>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-button-row { display:flex; flex-wrap:wrap; gap:8px; }\n.rk-button {\n  font: 600 14px/1.4 system-ui, sans-serif;\n  padding: 10px 17px;\n  background: var(--rk-accent);\n  color: var(--rk-on-accent);\n  border: 1px solid var(--rk-accent);\n  border-radius: 6px;\n  cursor: pointer;\n}\n.rk-button:hover:not(:disabled) { filter: brightness(.9); }\n.rk-button-outline { background: transparent; color: var(--rk-text); border-color: var(--rk-border); }\n.rk-button:disabled { opacity:.45; cursor:not-allowed; }\n.rk-button:focus-visible { outline:2px solid var(--rk-accent); outline-offset:3px; }\n",
    "js": "",
    "notes": [
      "Use type=\"button\" unless submitting a form.",
      "Use a real button for actions and an anchor for navigation."
    ],
    "height": 190
  },
  {
    "id": "input",
    "title": "Input",
    "category": "Forms",
    "summary": "A labeled text field with help text and visible focus.",
    "html": "<div class=\"rk-field\">\n  <label for=\"rk-email\">Email address</label>\n  <input id=\"rk-email\" type=\"email\" placeholder=\"you@example.com\" aria-describedby=\"rk-email-help\">\n  <small id=\"rk-email-help\">Use your work email address.</small>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-field { width:min(320px,100%); display:grid; gap:6px; color:var(--rk-text); font:14px/1.5 system-ui,sans-serif; }\n.rk-field label { font-weight:600; }\n.rk-field input { box-sizing:border-box; width:100%; padding:11px 12px; font:inherit; border:1px solid var(--rk-border); border-radius:6px; background:var(--rk-background); color:var(--rk-text); }\n.rk-field input:focus { outline:2px solid var(--rk-accent); outline-offset:1px; }\n.rk-field small { color:var(--rk-muted); }\n",
    "js": "",
    "notes": [
      "Keep a visible label associated with the input.",
      "Use the correct input type for each field."
    ],
    "height": 240
  },
  {
    "id": "checkbox",
    "title": "Checkbox",
    "category": "Forms",
    "summary": "Select individual options with native keyboard support.",
    "html": "<fieldset class=\"rk-checks\">\n  <legend>Notifications</legend>\n  <label><input type=\"checkbox\" checked> Product updates</label>\n  <label><input type=\"checkbox\"> Weekly digest</label>\n  <label><input type=\"checkbox\" disabled> System alerts</label>\n</fieldset>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-checks { border:0; margin:0; padding:0; display:grid; gap:12px; color:var(--rk-text); font:14px/1.5 system-ui,sans-serif; }\n.rk-checks legend { font-weight:650; margin-bottom:12px; }\n.rk-checks label { display:flex; align-items:center; gap:9px; cursor:pointer; }\n.rk-checks input { width:17px; height:17px; margin:0; accent-color:var(--rk-accent); }\n.rk-checks input:focus-visible { outline:2px solid var(--rk-accent); outline-offset:3px; }\n.rk-checks label:has(input:disabled) { opacity:.5; cursor:not-allowed; }\n",
    "js": "",
    "notes": [
      "Use a fieldset and legend when options form a group."
    ],
    "height": 240
  },
  {
    "id": "select",
    "title": "Select",
    "category": "Forms",
    "summary": "Choose one option using the browser’s native select.",
    "html": "<div class=\"rk-select\">\n  <label for=\"rk-region\">Region</label>\n  <select id=\"rk-region\">\n    <option value=\"\">Choose a region</option>\n    <option>Europe</option>\n    <option>North America</option>\n    <option>Asia Pacific</option>\n  </select>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-select { width:min(300px,100%); display:grid; gap:7px; color:var(--rk-text); font:14px/1.5 system-ui,sans-serif; }\n.rk-select label { font-weight:600; }\n.rk-select select { width:100%; padding:10px 12px; border:1px solid var(--rk-border); border-radius:6px; color:var(--rk-text); background:var(--rk-background); font:inherit; }\n.rk-select select:focus-visible { outline:2px solid var(--rk-accent); outline-offset:2px; }\n",
    "js": "",
    "notes": [
      "Native selects support keyboard navigation and mobile pickers."
    ],
    "height": 190
  },
  {
    "id": "switch",
    "title": "Switch",
    "category": "Forms",
    "summary": "Toggle a persistent preference on or off.",
    "html": "<label class=\"rk-switch\">\n  <input type=\"checkbox\" role=\"switch\" checked>\n  <span class=\"rk-switch-track\" aria-hidden=\"true\"></span>\n  <span>Email notifications</span>\n</label>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-switch { display:inline-flex; align-items:center; gap:10px; cursor:pointer; font:14px/1.5 system-ui,sans-serif; color:var(--rk-text); position:relative; }\n.rk-switch input { position:absolute; width:42px; height:24px; margin:0; opacity:0; cursor:pointer; }\n.rk-switch-track { width:42px; height:24px; border-radius:20px; background:#84918a; position:relative; pointer-events:none; transition:background .18s; }\n.rk-switch-track::after { content:\"\"; position:absolute; width:18px; height:18px; left:3px; top:3px; background:#fff; border-radius:50%; transition:transform .18s; }\n.rk-switch input:checked + .rk-switch-track { background:#435b15; }\n.rk-switch input:checked + .rk-switch-track::after { transform:translateX(18px); }\n.rk-switch input:focus-visible + .rk-switch-track { outline:2px solid var(--rk-accent); outline-offset:3px; }\n@media(prefers-reduced-motion:reduce) { .rk-switch-track,.rk-switch-track::after { transition:none; } }\n",
    "js": "",
    "notes": [
      "The switch uses a native checkbox with role=\"switch\"."
    ],
    "height": 180
  },
  {
    "id": "card",
    "title": "Card",
    "category": "Layout",
    "summary": "Group related information into a flexible surface.",
    "html": "<article class=\"rk-card\">\n  <span class=\"rk-card-eyebrow\">PROJECT</span>\n  <h3>Website redesign</h3>\n  <p>Update the landing page and improve the mobile experience.</p>\n  <div class=\"rk-card-footer\">Last updated today <span>↗</span></div>\n</article>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-card { width:min(300px,100%); box-sizing:border-box; border:1px solid var(--rk-border); border-radius:9px; background:var(--rk-background); color:var(--rk-text); padding:20px; font:14px/1.6 system-ui,sans-serif; }\n.rk-card-eyebrow { font-size:11px; font-weight:700; letter-spacing:.09em; color:var(--rk-muted); }\n.rk-card h3 { font-size:19px; margin:8px 0 4px; }\n.rk-card p { margin:0; color:var(--rk-muted); }\n.rk-card-footer { display:flex; justify-content:space-between; margin-top:17px; padding-top:13px; border-top:1px solid var(--rk-border); color:var(--rk-muted); font-size:12px; }\n",
    "js": "",
    "notes": [
      "Choose a semantic container such as article when the content stands on its own."
    ],
    "height": 275
  },
  {
    "id": "accordion",
    "title": "Accordion",
    "category": "Layout",
    "summary": "Reveal related content on demand with native details elements.",
    "html": "<div class=\"rk-accordion\">\n  <details open>\n    <summary>Do I need a framework?</summary>\n    <p>No. Everything is built with native web technologies.</p>\n  </details>\n  <details>\n    <summary>Can I customize components?</summary>\n    <p>Yes. Change the CSS tokens or edit the styles directly.</p>\n  </details>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-accordion { width:min(400px,100%); font:14px/1.6 system-ui,sans-serif; color:var(--rk-text); }\n.rk-accordion details { border-bottom:1px solid var(--rk-border); background:var(--rk-background); }\n.rk-accordion summary { padding:13px 10px; font-weight:600; cursor:pointer; }\n.rk-accordion summary:focus-visible { outline:2px solid var(--rk-accent); outline-offset:2px; }\n.rk-accordion p { margin:0; padding:0 10px 13px; color:var(--rk-muted); }\n",
    "js": "",
    "notes": [
      "Native details/summary works without JavaScript."
    ],
    "height": 300
  },
  {
    "id": "badge",
    "title": "Badge",
    "category": "Feedback",
    "summary": "Communicate a status or category with compact labels.",
    "html": "<div class=\"rk-badges\">\n  <span class=\"rk-badge rk-badge-success\">Active</span>\n  <span class=\"rk-badge rk-badge-warning\">Pending</span>\n  <span class=\"rk-badge\">Draft</span>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-badges { display:flex; flex-wrap:wrap; gap:8px; }\n.rk-badge { display:inline-flex; padding:3px 9px; border-radius:20px; color:var(--rk-text); background:var(--rk-surface); border:1px solid var(--rk-border); font:600 12px/1.5 system-ui,sans-serif; }\n.rk-badge-success { background:var(--rk-soft); color:var(--rk-success); border-color:transparent; }\n.rk-badge-warning { color:#855000; background:#fff2cf; border-color:#eedca4; }\n",
    "js": "",
    "notes": [
      "Use meaningful text rather than communicating state through color alone."
    ],
    "height": 175
  },
  {
    "id": "alert",
    "title": "Alert",
    "category": "Feedback",
    "summary": "Share important contextual information without interrupting the user.",
    "html": "<div class=\"rk-alert\" role=\"status\">\n  <span aria-hidden=\"true\">✓</span>\n  <div><strong>Changes saved</strong><p>Your preferences are up to date.</p></div>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-alert { width:min(390px,100%); box-sizing:border-box; display:flex; gap:12px; padding:15px; border:1px solid var(--rk-border); border-left:3px solid var(--rk-accent); border-radius:6px; background:var(--rk-soft); color:var(--rk-text); font:14px/1.5 system-ui,sans-serif; }\n.rk-alert > span { color:var(--rk-success); font-weight:700; }\n.rk-alert p { margin:4px 0 0; color:var(--rk-muted); }\n",
    "js": "",
    "notes": [
      "Use role=\"status\" for non-urgent updates and role=\"alert\" only for urgent announcements."
    ],
    "height": 190
  },
  {
    "id": "progress",
    "title": "Progress",
    "category": "Feedback",
    "summary": "Show progress with a native progress element.",
    "html": "<div class=\"rk-progress\">\n  <div><label for=\"rk-upload\">Uploading files</label><span>72%</span></div>\n  <progress id=\"rk-upload\" value=\"72\" max=\"100\">72%</progress>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-progress { width:min(340px,100%); font:14px/1.5 system-ui,sans-serif; color:var(--rk-text); }\n.rk-progress div { display:flex; justify-content:space-between; margin-bottom:9px; }\n.rk-progress progress { display:block; width:100%; height:10px; accent-color:var(--rk-accent); border:0; border-radius:10px; overflow:hidden; background:var(--rk-surface); }\n.rk-progress progress::-webkit-progress-bar { background:var(--rk-surface); border-radius:10px; }\n.rk-progress progress::-webkit-progress-value { background:var(--rk-accent); border-radius:10px; }\n.rk-progress progress::-moz-progress-bar { background:var(--rk-accent); border-radius:10px; }\n",
    "js": "",
    "notes": [
      "Update both the value and the visible percentage when progress changes."
    ],
    "height": 175
  },
  {
    "id": "toast",
    "title": "Toast",
    "category": "Feedback",
    "summary": "Show a temporary, dismissible confirmation message.",
    "html": "<div class=\"rk-toast-demo\">\n  <button class=\"rk-toast-trigger\" type=\"button\">Show notification</button>\n  <div class=\"rk-toast-region\" role=\"status\" aria-live=\"polite\">\n    <div class=\"rk-toast\" hidden>\n      <span>✓ &nbsp;Changes saved successfully.</span>\n      <button type=\"button\" aria-label=\"Dismiss notification\">×</button>\n    </div>\n  </div>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-toast-demo { font:14px/1.5 system-ui,sans-serif; color:var(--rk-text); text-align:center; }\n.rk-toast-trigger { padding:10px 15px; border-radius:6px; border:0; background:var(--rk-accent); color:var(--rk-on-accent); font:inherit; cursor:pointer; }\n.rk-toast-region { min-height:65px; margin-top:15px; }\n.rk-toast { display:flex; align-items:center; gap:14px; justify-content:space-between; padding:12px 14px; background:var(--rk-background); border:1px solid var(--rk-border); border-radius:8px; box-shadow:0 6px 20px #0001; }\n.rk-toast[hidden] { display:none; }\n.rk-toast button { font:inherit; color:var(--rk-muted); border:0; background:transparent; cursor:pointer; font-size:19px; }\n.rk-toast-demo button:focus-visible { outline:2px solid var(--rk-accent); outline-offset:3px; }\n",
    "js": "document.querySelectorAll('.rk-toast-demo').forEach(root => {\n  const toast = root.querySelector('.rk-toast');\n  let timer;\n  function dismiss() {\n    clearTimeout(timer);\n    toast.hidden = true;\n  }\n  root.querySelector('.rk-toast-trigger').addEventListener('click', () => {\n    clearTimeout(timer);\n    toast.hidden = false;\n    timer = setTimeout(dismiss, 5000);\n  });\n  toast.querySelector('button').addEventListener('click', dismiss);\n});\n",
    "notes": [
      "Keep critical information visible elsewhere; a toast should not be the only source of important content."
    ],
    "height": 220
  },
  {
    "id": "dialog",
    "title": "Dialog",
    "category": "Overlays",
    "summary": "Present a focused task using the native dialog element.",
    "html": "<button class=\"rk-dialog-open\" type=\"button\">Open dialog</button>\n<dialog class=\"rk-dialog\" aria-labelledby=\"rk-dialog-title\">\n  <form method=\"dialog\">\n    <h3 id=\"rk-dialog-title\">Publish changes?</h3>\n    <p>Your changes will be available to everyone with access.</p>\n    <div class=\"rk-dialog-actions\">\n      <button value=\"cancel\" autofocus>Cancel</button>\n      <button value=\"confirm\">Publish</button>\n    </div>\n  </form>\n</dialog>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-dialog-open,.rk-dialog-actions button { padding:9px 14px; border:1px solid var(--rk-border); border-radius:6px; font:600 14px system-ui,sans-serif; cursor:pointer; background:var(--rk-background); color:var(--rk-text); }\n.rk-dialog-open,.rk-dialog-actions button:last-child { background:var(--rk-accent); color:var(--rk-on-accent); border-color:var(--rk-accent); }\n.rk-dialog { width:min(340px,calc(100% - 44px)); box-sizing:border-box; border:1px solid var(--rk-border); border-radius:10px; background:var(--rk-background); color:var(--rk-text); padding:21px; font:14px/1.5 system-ui,sans-serif; }\n.rk-dialog::backdrop { background:#101f1870; }\n.rk-dialog h3 { margin:0; font-size:18px; }\n.rk-dialog p { margin:8px 0 20px; color:var(--rk-muted); }\n.rk-dialog-actions { display:flex; justify-content:flex-end; gap:8px; }\n.rk-dialog button:focus-visible,.rk-dialog-open:focus-visible { outline:2px solid var(--rk-accent); outline-offset:3px; }\n",
    "js": "const dialog = document.querySelector('.rk-dialog');\ndocument.querySelector('.rk-dialog-open').addEventListener('click', () => dialog.showModal());\n",
    "notes": [
      "Native dialogs handle modal focus containment and Escape to close.",
      "Listen for the close event and read dialog.returnValue to handle the selected action."
    ],
    "height": 310
  },
  {
    "id": "dropdown",
    "title": "Dropdown",
    "category": "Overlays",
    "summary": "Open a compact list of contextual actions.",
    "html": "<div class=\"rk-dropdown\">\n  <button type=\"button\" aria-expanded=\"false\" aria-controls=\"rk-actions\">Options <span aria-hidden=\"true\">⌄</span></button>\n  <div id=\"rk-actions\" class=\"rk-dropdown-panel\" hidden>\n    <button type=\"button\">Rename</button>\n    <button type=\"button\">Duplicate</button>\n    <button type=\"button\">Archive</button>\n  </div>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-dropdown { position:relative; width:170px; font:14px/1.5 system-ui,sans-serif; }\n.rk-dropdown > button { display:flex; justify-content:space-between; width:100%; padding:10px 13px; color:var(--rk-text); background:var(--rk-background); border:1px solid var(--rk-border); border-radius:6px; font:inherit; cursor:pointer; }\n.rk-dropdown-panel { position:absolute; z-index:1; top:calc(100% + 6px); left:0; right:0; padding:5px; background:var(--rk-background); border:1px solid var(--rk-border); border-radius:7px; box-shadow:0 8px 24px #0002; }\n.rk-dropdown-panel[hidden] { display:none; }\n.rk-dropdown-panel button { display:block; width:100%; text-align:left; font:inherit; border:0; border-radius:4px; background:transparent; color:var(--rk-text); padding:8px; cursor:pointer; }\n.rk-dropdown-panel button:hover { background:var(--rk-surface); }\n.rk-dropdown button:focus-visible { outline:2px solid var(--rk-accent); outline-offset:2px; }\n",
    "js": "document.querySelectorAll('.rk-dropdown').forEach(root => {\n  const trigger = root.querySelector('button');\n  const panel = root.querySelector('.rk-dropdown-panel');\n  function setOpen(open) {\n    trigger.setAttribute('aria-expanded', String(open));\n    panel.hidden = !open;\n  }\n  trigger.addEventListener('click', () => setOpen(panel.hidden));\n  panel.addEventListener('click', e => {\n    if (e.target.closest('button')) { setOpen(false); trigger.focus(); }\n  });\n  document.addEventListener('click', e => {\n    if (!root.contains(e.target)) setOpen(false);\n  });\n  root.addEventListener('keydown', e => {\n    if (e.key === 'Escape' && !panel.hidden) {\n      setOpen(false); trigger.focus();\n    }\n  });\n});\n",
    "notes": [
      "This is a disclosure of normal buttons, not an ARIA menu; use Tab to move through options.",
      "Attach your own action handlers to the buttons."
    ],
    "height": 310
  },
  {
    "id": "tabs",
    "title": "Tabs",
    "category": "Navigation",
    "summary": "Switch between adjacent content panels with keyboard support.",
    "html": "<div class=\"rk-tabs\">\n  <div role=\"tablist\" aria-label=\"Account settings\">\n    <button role=\"tab\" id=\"rk-tab-profile\" aria-controls=\"rk-panel-profile\" aria-selected=\"true\">Profile</button>\n    <button role=\"tab\" id=\"rk-tab-security\" aria-controls=\"rk-panel-security\" aria-selected=\"false\" tabindex=\"-1\">Security</button>\n  </div>\n  <section role=\"tabpanel\" id=\"rk-panel-profile\" aria-labelledby=\"rk-tab-profile\" tabindex=\"0\">Manage your profile details.</section>\n  <section role=\"tabpanel\" id=\"rk-panel-security\" aria-labelledby=\"rk-tab-security\" tabindex=\"0\" hidden>Update your password and security settings.</section>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-tabs { width:min(380px,100%); color:var(--rk-text); font:14px/1.5 system-ui,sans-serif; }\n.rk-tabs [role=\"tablist\"] { display:flex; gap:5px; border-bottom:1px solid var(--rk-border); }\n.rk-tabs [role=\"tab\"] { padding:10px 15px; border:0; border-bottom:2px solid transparent; background:transparent; color:var(--rk-muted); font:inherit; cursor:pointer; }\n.rk-tabs [aria-selected=\"true\"] { border-color:var(--rk-accent); color:var(--rk-accent); font-weight:650; }\n.rk-tabs [role=\"tabpanel\"] { padding:19px 12px; background:var(--rk-background); }\n.rk-tabs :focus-visible { outline:2px solid var(--rk-accent); outline-offset:2px; }\n",
    "js": "document.querySelectorAll('.rk-tabs').forEach(root => {\n  const tabs = [...root.querySelectorAll('[role=\"tab\"]')];\n  function select(index, focus = false) {\n    tabs.forEach((tab, i) => {\n      tab.setAttribute('aria-selected', String(i === index));\n      tab.tabIndex = i === index ? 0 : -1;\n      document.getElementById(tab.getAttribute('aria-controls')).hidden = i !== index;\n    });\n    if (focus) tabs[index].focus();\n  }\n  tabs.forEach((tab, i) => {\n    tab.addEventListener('click', () => select(i));\n    tab.addEventListener('keydown', e => {\n      const next = { ArrowRight: (i+1)%tabs.length, ArrowLeft: (i-1+tabs.length)%tabs.length, Home: 0, End: tabs.length-1 }[e.key];\n      if (next !== undefined) { e.preventDefault(); select(next, true); }\n    });\n  });\n});\n",
    "notes": [
      "Use Left/Right arrows, Home and End to switch tabs.",
      "Give each tab and panel a unique ID when adding more than one example."
    ],
    "height": 235
  },
  {
    "id": "table",
    "title": "Table",
    "category": "Data display",
    "summary": "Display structured data with semantic column headers.",
    "html": "<div class=\"rk-table-wrap\" tabindex=\"0\" aria-label=\"Project table\">\n  <table class=\"rk-table\">\n    <thead><tr><th scope=\"col\">Project</th><th scope=\"col\">Status</th><th scope=\"col\">Updated</th></tr></thead>\n    <tbody>\n      <tr><td>Ricko UI</td><td>Active</td><td>Today</td></tr>\n      <tr><td>Documentation</td><td>Review</td><td>Yesterday</td></tr>\n      <tr><td>Website</td><td>Draft</td><td>Dec 21</td></tr>\n    </tbody>\n  </table>\n</div>\n",
    "css": "/* Optional theme tokens: adapt these to your project. */\n:root {\n  color-scheme: light;\n  --rk-background: #fff;\n  --rk-text: #22231f;\n  --rk-muted: #62645c;\n  --rk-border: #dcded5;\n  --rk-surface: #f4f4ef;\n  --rk-accent: #435b15;\n  --rk-on-accent: #fff;\n  --rk-soft: #eaf0d9;\n  --rk-success: #435b15;\n}\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --rk-background: #191a20;\n  --rk-text: #f7f5ed;\n  --rk-muted: #a9a9a8;\n  --rk-border: #39393d;\n  --rk-surface: #25262c;\n  --rk-accent: #d8fa69;\n  --rk-on-accent: #14151a;\n  --rk-soft: #2c3220;\n  --rk-success: #d8fa69;\n}\n\n.rk-table-wrap { width:min(470px,100%); overflow:auto; border:1px solid var(--rk-border); background:var(--rk-background); border-radius:8px; }\n.rk-table { border-collapse:collapse; width:100%; text-align:left; color:var(--rk-text); font:13px/1.5 system-ui,sans-serif; }\n.rk-table th,.rk-table td { padding:12px; white-space:nowrap; border-bottom:1px solid var(--rk-border); }\n.rk-table th { background:var(--rk-surface); color:var(--rk-muted); font-weight:600; }\n.rk-table tr:last-child td { border-bottom:0; }\n.rk-table-wrap:focus-visible { outline:2px solid var(--rk-accent); outline-offset:3px; }\n",
    "js": "",
    "notes": [
      "Use scope=\"col\" or scope=\"row\" on header cells.",
      "The wrapper allows horizontal scrolling on small screens."
    ],
    "height": 285
  }
];

