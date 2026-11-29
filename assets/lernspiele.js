// Shared tablet controls and round lifecycle for the five maths games.
const byId = (id) => document.getElementById(id);
const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pick = (list) => list[rand(0, list.length - 1)];
function element(tag, text, parent, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  parent.append(node);
  return node;
}
function action(parent, text, click) {
  const button = element('button', text, parent);
  button.type = 'button';
  button.onclick = click;
  return button;
}
function numericEntry(onChange) {
  const entry = byId('entry');
  const output = element('output', '?', entry);
  const pad = element('div', '', entry, 'digits');
  let digits = '';
  function type(key) {
    if (key === '⌫') digits = digits.slice(0, -1);
    else if (digits.length < 3) digits = String(Number(digits + key));
    output.value = digits || '?';
    if (onChange) onChange(digits === '' ? null : Number(digits));
  }
  for (const key of '1234567890⌫') action(pad, key, () => type(key));
  return { read: () => (digits === '' ? null : Number(digits)), type };
}
function runGame(config) {
  let profile, task, index, solved, paying;
  const choices = {};
  for (const [key, label, options] of config.settings) {
    const field = element('label', label, byId('settings'));
    const select = element('select', undefined, field);
    for (const [value, text] of options) select.add(new Option(text, value));
    choices[key] = select;
  }
  function menu() {
    byId('round').hidden = true;
    byId('menu').hidden = false;
    byId('collection').textContent = '';
    byId('start').focus({ preventScroll: true });
  }
  document.addEventListener('burg-profile', (event) => {
    profile = event.detail;
    byId('game').hidden = false;
    menu();
  });
  function next() {
    index++;
    solved = false;
    byId('progress').textContent = 'Aufgabe ' + index + ' von 5';
    for (const id of ['scene', 'entry', 'message']) byId(id).replaceChildren();
    byId('advance').hidden = true;
    byId('check').hidden = byId('help').hidden = false;
    const settings = Object.fromEntries(Object.entries(choices).map(([k, s]) => [k, s.value]));
    byId('scene').inert = byId('entry').inert = false;
    task = config.build(settings, index);
    byId('question').textContent = task.prompt;
    byId('question').tabIndex = -1;
    byId('question').focus({ preventScroll: true });
  }
  byId('start').onclick = () => {
    byId('menu').hidden = true;
    byId('round').hidden = false;
    index = 0;
    next();
    window.scrollTo(0, 0);
  };
  byId('help').onclick = () => {
    byId('message').textContent = task.hint();
  };
  async function payout() {
    paying = true;
    byId('advance').disabled = byId('switch-profile').disabled = true;
    try {
      const db = firebase.firestore();
      const ref = db.collection('global_profiles').doc(profile.id);
      await db.runTransaction(async (tx) => {
        const snapshot = await tx.get(ref);
        tx.update(ref, { coins: snapshot.data().coins + 5 });
      });
      byId('message').textContent = task.success + ' 🪙 5 Münzen für ' + profile.name + '!';
      byId('advance').textContent = 'Neue Runde';
      byId('advance').onclick = menu;
    } catch {
      byId('message').textContent = 'Die Münzen konnten nicht gutgeschrieben werden.';
      byId('advance').textContent = 'Gutschrift erneut versuchen';
      byId('advance').onclick = payout;
    } finally {
      paying = false;
      byId('advance').disabled = byId('switch-profile').disabled = false;
    }
  }
  byId('check').onclick = () => {
    if (solved) return;
    if (!task.correct()) {
      byId('message').textContent = 'Versuch es noch einmal. ' + task.hint();
      return;
    }
    solved = true;
    if (task.finish) task.finish();
    byId('help').hidden = byId('check').hidden = true;
    for (const id of ['scene', 'entry']) byId(id).inert = true;
    byId('message').textContent = task.success;
    const last = index === 5;
    byId('advance').hidden = false;
    byId('advance').textContent = last ? 'Neue Runde' : 'Weiter →';
    byId('advance').onclick = last ? menu : next;
    if (last && profile) payout();
    byId('advance').focus({ preventScroll: true });
  };
  document.addEventListener('keydown', (event) => {
    if (
      byId('game').hidden ||
      byId('round').hidden ||
      solved ||
      paying ||
      !task.type ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey
    )
      return;
    if (/^\d$/.test(event.key) || event.key === 'Backspace') {
      event.preventDefault();
      task.type(event.key === 'Backspace' ? '⌫' : event.key);
      byId('check').focus({ preventScroll: true });
    }
  });
  const full = byId('fullscreen'),
    root = document.documentElement;
  const request = root.requestFullscreen || root.webkitRequestFullscreen;
  if (request) {
    full.hidden = false;
    full.onclick = async () => {
      try {
        if (document.fullscreenElement || document.webkitFullscreenElement)
          await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        else await request.call(root);
      } catch {}
    };
    const sync = () => {
      const active = !!(document.fullscreenElement || document.webkitFullscreenElement);
      full.textContent = active ? '⛶ Beenden' : '⛶ Vollbild';
      full.setAttribute('aria-pressed', String(active));
    };
    for (const name of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(name, sync);
  }
}
const levels = [
  'level',
  'Stufe',
  [
    ['1', 'Leicht'],
    ['2', 'Mittel'],
    ['3', 'Profi'],
  ],
];
