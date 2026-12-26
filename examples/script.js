'use strict';

const $ = selector => document.querySelector(selector);
const initial = [
  { id: 'website', name: 'Website redesign', priority: 'High', done: false },
  { id: 'documentation', name: 'Documentation', priority: 'Normal', done: true },
  { id: 'ui-kit', name: 'Component library', priority: 'Low', done: false }
];
const key = 'ricko-ui-workspace-example';
let state = { projects: initial.map(p => ({ ...p })), theme: 'light', notifications: true, compact: false };
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && Array.isArray(saved.projects)) state = { ...state, ...saved };
} catch {}
let filter = 'all';
let pendingAction = null;
let toastTimer;
const tabs = [...document.querySelectorAll('[role="tab"]')];

function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
}

function visibleProjects() {
  const q = $('#query').value.trim().toLowerCase();
  const priority = $('#priority').value;
  return state.projects.filter(p =>
    p.name.toLowerCase().includes(q) &&
    (priority === 'all' || p.priority === priority) &&
    (filter === 'all' || (filter === 'completed' ? p.done : !p.done))
  );
}

function cell(row, text) {
  const td = document.createElement('td');
  td.textContent = text;
  row.append(td);
  return td;
}

function render() {
  document.documentElement.dataset.theme = state.theme === 'dark' ? 'dark' : 'light';
  $('#theme-toggle').textContent = state.theme === 'dark' ? 'Light mode' : 'Dark mode';
  $('#notifications').checked = state.notifications;
  $('#compact').checked = state.compact;
  document.body.classList.toggle('compact', state.compact);
  const completed = state.projects.filter(p => p.done).length;
  const percent = state.projects.length ? Math.round(completed / state.projects.length * 100) : 0;
  $('#stat-total').textContent = state.projects.length;
  $('#stat-completed').textContent = completed;
  $('#overall-progress').value = percent;
  $('#overall-progress').textContent = percent + '%';
  $('#progress-value').textContent = percent + '%';
  const visible = visibleProjects();
  $('#projects').replaceChildren();
  for (const project of visible) {
    const row = document.createElement('tr');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = project.done;
    check.setAttribute('aria-label', 'Complete ' + project.name);
    check.addEventListener('change', () => {
      project.done = check.checked;
      update(project.done ? 'Project completed' : 'Project reopened');
    });
    cell(row, '').append(check);
    cell(row, project.name);
    cell(row, project.priority);
    const status = document.createElement('span');
    status.className = 'rk-badge ' + (project.done ? 'rk-badge-success' : 'rk-badge-warning');
    status.textContent = project.done ? 'Completed' : 'Active';
    cell(row, '').append(status);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label','Remove '+project.name);
    remove.addEventListener('click', () => confirmAction('Remove project?', 'Remove “' + project.name + '” from this demo?', 'Remove', () => {
      state.projects = state.projects.filter(p => p.id !== project.id);
      update('Project removed');
    }));
    cell(row, '').append(remove);
    $('#projects').append(row);
  }
  if (!visible.length) {
    const row = document.createElement('tr');
    const td = cell(row, 'No matching projects.');
    td.colSpan = 5;
    $('#projects').append(row);
  }
  $('#results-count').textContent = 'Showing ' + visible.length + ' of ' + state.projects.length + ' projects';
}

function notify(message) {
  clearTimeout(toastTimer);
  const toast = $('.rk-toast');
  if (!state.notifications) { toast.hidden = true; return; }
  $('#toast-text').textContent = message;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 5000);
}

function update(message) {
  save();
  render();
  $('#banner-message').textContent = message + '. Your changes are saved in this browser.';
  notify(message);
}

function setTab(tab, focus = false) {
  tabs.forEach(t => {
    const selected = tab === t;
    t.setAttribute('aria-selected', String(selected));
    t.tabIndex = selected ? 0 : -1;
  });
  filter = tab.id.replace('tab-', '');
  $('#project-results').setAttribute('aria-labelledby', tab.id);
  if (focus) tab.focus();
  render();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => setTab(tab));
  tab.addEventListener('keydown', event => {
    const next = { ArrowRight:(index+1)%tabs.length, ArrowLeft:(index-1+tabs.length)%tabs.length, Home:0, End:tabs.length-1 }[event.key];
    if (next !== undefined) { event.preventDefault(); setTab(tabs[next], true); }
  });
});
$('#query').addEventListener('input', render);
$('#priority').addEventListener('change', render);
$('#theme-toggle').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  update('Theme updated');
});
$('#notifications').addEventListener('change', event => {
  state.notifications = event.target.checked;
  update('Notification preference updated');
});
$('#compact').addEventListener('change', event => {
  state.compact = event.target.checked;
  update('Display preference updated');
});
$('#new-project').addEventListener('click', () => {
  $('#project-form').reset();
  $('#project-dialog').showModal();
});
$('#project-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#project-name').value.trim();
  if (!name) return;
  state.projects.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), name, priority: $('#project-priority').value, done: false });
  $('#project-dialog').close();
  $('#query').value = '';
  $('#priority').value = 'all';
  setTab(tabs[0]);
  update('Project created');
});

function confirmAction(title, message, button, action) {
  $('#confirm-title').textContent = title;
  $('#confirm-message').textContent = message;
  $('#confirm-button').textContent = button;
  pendingAction = action;
  $('#confirm-dialog').showModal();
}
$('#confirm-form').addEventListener('submit', event => {
  event.preventDefault();
  const action = pendingAction;
  $('#confirm-dialog').close();
  if (action) action();
});
$('#confirm-dialog').addEventListener('close', () => { pendingAction = null; });
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.close).close()));

const options = $('#options');
const panel = $('#options-panel');
function dropdown(open) {
  options.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
}
options.addEventListener('click', () => dropdown(panel.hidden));
document.addEventListener('click', event => { if (!event.target.closest('.rk-dropdown')) dropdown(false); });
$('.rk-dropdown').addEventListener('keydown', event => { if (event.key === 'Escape') { dropdown(false); options.focus(); } });
panel.addEventListener('click', event => {
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  dropdown(false);
  options.focus();
  if (action === 'complete') {
    visibleProjects().forEach(p => { p.done = true; });
    update('Visible projects completed');
  } else {
    confirmAction('Reset demo?', 'Restore the original three projects and preferences?', 'Reset', () => {
      state = { projects: initial.map(p => ({ ...p })), theme:'light', notifications:true, compact:false };
      $('#query').value = '';
      $('#priority').value = 'all';
      setTab(tabs[0]);
      update('Demo reset');
    });
  }
});
$('.rk-toast button').addEventListener('click', () => { clearTimeout(toastTimer); $('.rk-toast').hidden = true; });
render();
