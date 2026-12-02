'use strict';

const $ = (id) => document.getElementById(id);
const cells = Array.from({ length: 16 }, (_, i) => i);
const neighbors = cells.map((i) =>
  cells.filter(
    (j) =>
      i !== j && Math.abs((i % 4) - (j % 4)) <= 1 && Math.abs(Math.floor(i / 4) - Math.floor(j / 4)) <= 1,
  ),
);

function shuffled(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Empty cells may be filled while planting a word. Once filled, the same search
// finds a legal path on the finished board without changing any letters.
function wordPath(board, word, planting = false) {
  function visit(path, candidates) {
    const letter = word[path.length];
    if (planting)
      candidates = shuffled(candidates).sort(
        (a, b) => Number(board[b] === letter) - Number(board[a] === letter),
      );
    for (const cell of candidates) {
      if (path.includes(cell) || (board[cell] !== letter && !(planting && !board[cell]))) continue;
      const next = path.concat(cell);
      if (next.length === word.length) return next;
      const rest = visit(next, neighbors[cell]);
      if (rest) return rest;
    }
    return null;
  }
  return visit([], cells);
}

function newGarden() {
  const board = Array(16).fill('');
  let planted = 0;
  for (const [name] of shuffled(clues)) {
    const word = name.toUpperCase();
    const path = wordPath(board, word, true);
    if (!path) continue;
    path.forEach((cell, i) => {
      board[cell] = word[i];
    });
    if (++planted === 5) break;
  }
  // This arrangement contains Hase, Maus, Hund, Esel and Haus.
  const letters =
    planted < 5
      ? Array.from('HASEMAUSHUNDESEL')
      : board.map((c) => c || 'ENRTAISL'[Math.floor(Math.random() * 8)]);
  const targets = shuffled(clues).flatMap(([name, icon, hint]) => {
    const key = name.toUpperCase(),
      path = wordPath(letters, key);
    return path ? [{ key, icon, hint, path }] : [];
  });
  return { letters, targets };
}

let garden,
  mode,
  profile,
  found,
  trail,
  album,
  pending = false,
  pointer = null,
  lastCell = null;
const buttons = cells.map((i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.cell = i;
  button.addEventListener('click', (event) => {
    if (event.detail === 0) select(i);
  });
  $('board').append(button);
  return button;
});
function albumKey() {
  return 'lernkumpel.woerterwurm.' + (profile ? 'profil.' + profile.id : 'gast');
}
function loadAlbum() {
  try {
    return JSON.parse(localStorage.getItem(albumKey())) || [];
  } catch {
    return [];
  }
}
function menu() {
  $('garden').hidden = true;
  $('game').hidden = $('menu').hidden = false;
  const saved = loadAlbum();
  album = new Set(Array.isArray(saved) ? saved : []);
  $('album').textContent = album.size
    ? Array.from(album)
        .sort((a, b) => a.localeCompare(b, 'de'))
        .join(' · ')
    : 'Dein erstes Wort wartet im Garten.';
  $('hunt').focus({ preventScroll: true });
}
document.addEventListener('burg-profile', (event) => {
  profile = event.detail;
  menu();
});

function clue() {
  return garden.targets.find((target) => !found.has(target.key));
}
function spell() {
  return trail.map((i) => garden.letters[i]).join('');
}
function paintTrail() {
  buttons.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(trail.includes(i)));
    button.classList.toggle('last', trail.at(-1) === i);
  });
  $('word').textContent = spell() || '…';
  $('undo').disabled = pending || !trail.length;
  $('feed').disabled = pending || trail.length < 2;
}
function start(nextMode) {
  garden = newGarden();
  mode = nextMode;
  found = new Set();
  trail = [];
  pending = false;
  $('menu').hidden = true;
  $('garden').hidden = false;
  $('again').hidden = true;
  $('feed').hidden = false;
  $('help').hidden = $('undo').hidden = false;
  $('speak').hidden = mode !== 'hunt' || !('speechSynthesis' in window);
  $('feedback').textContent = '';
  buttons.forEach((button, i) => {
    button.textContent = garden.letters[i];
    button.className = '';
    button.disabled = false;
    button.setAttribute(
      'aria-label',
      garden.letters[i] + ', Reihe ' + (1 + Math.floor(i / 4)) + ', Spalte ' + (1 + (i % 4)),
    );
  });
  refresh();
  buttons[0].focus({ preventScroll: true });
}
function refresh() {
  const done = found.size === 5;
  $('progress').textContent =
    (mode === 'hunt' ? 'Wortjagd' : 'Freie Suche') + ' · ' + found.size + ' von 5 Wörtern';
  $('clue').textContent = done
    ? '🐛 Satt und glücklich!'
    : mode === 'free'
      ? 'Welche Wörter entdeckst du?'
      : clue().icon + ' ' + clue().hint;
  $('found').textContent = Array.from(found, (k) => vocabulary.get(k)).join(' · ');
  buttons.forEach((b) => b.classList.remove('hint'));
  paintTrail();
  if (done) {
    for (const id of ['help', 'speak', 'undo', 'feed']) $(id).hidden = true;
    buttons.forEach((b) => {
      b.disabled = true;
    });
    $('again').hidden = false;
    $('again').focus({ preventScroll: true });
  }
}
function select(i) {
  if (pending || !garden || found.size === 5) return;
  const last = trail.at(-1);
  if (i === last || (trail.length > 1 && i === trail.at(-2))) trail.pop();
  else if (last === undefined || (!trail.includes(i) && neighbors[last].includes(i))) trail.push(i);
  else {
    $('feedback').textContent = 'Wähle ein freies Feld direkt neben dem letzten Buchstaben.';
    return;
  }
  $('feedback').textContent = '';
  paintTrail();
}
const board = $('board');
board.onpointerdown = (event) => {
  const tile = event.target.closest('[data-cell]');
  if (!tile || pointer !== null || event.button !== 0 || pending || found.size === 5) return;
  pointer = event.pointerId;
  lastCell = Number(tile.dataset.cell);
  board.setPointerCapture(pointer);
  select(lastCell);
};
board.onpointermove = (event) => {
  if (event.pointerId !== pointer) return;
  const tile = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-cell]');
  if (!tile) return;
  const cell = Number(tile.dataset.cell);
  if (cell !== lastCell) {
    lastCell = cell;
    select(cell);
  }
};
board.onlostpointercapture = () => {
  pointer = null;
  lastCell = null;
};
$('undo').onclick = () => {
  trail.pop();
  paintTrail();
};
$('help').onclick = () => {
  if (pending || found.size === 5) return;
  const target = clue();
  buttons[target.path[0]].classList.add('hint');
  $('feedback').textContent =
    'Hier beginnt ein Wort mit ' +
    target.key[0] +
    '.' +
    (mode === 'free' ? ' ' + target.icon + ' ' + target.hint : '');
};
$('speak').onclick = () => {
  speechSynthesis.cancel();
  const text = new SpeechSynthesisUtterance(clue().hint);
  text.lang = 'de-DE';
  text.rate = 0.85;
  speechSynthesis.speak(text);
};
$('feed').onclick = async () => {
  if (pending || found.size === 5) return;
  const key = spell(),
    name = vocabulary.get(key);
  if (!name || found.has(key)) {
    $('feedback').textContent = name
      ? 'Das Wort hast du in dieser Runde schon gefunden.'
      : 'Dieses Wort kennt der Wurm noch nicht. Versuche ein anderes!';
    trail = [];
    paintTrail();
    return;
  }
  const last = found.size === 4;
  const extra = mode === 'hunt' && key !== clue().key;
  pending = true;
  paintTrail();
  $('switch-profile').disabled = true;
  try {
    if (profile) await creditMathCoins(profile.id, last ? 18 : 8);
  } catch {
    $('feedback').textContent = 'Die Münzen konnten nicht gespeichert werden. Tippe noch einmal auf Füttern.';
    return;
  } finally {
    pending = false;
    $('switch-profile').disabled = false;
    paintTrail();
  }
  found.add(key);
  album.add(name);
  try {
    localStorage.setItem(albumKey(), JSON.stringify([...new Set([...loadAlbum(), ...album])]));
  } catch {}
  trail = [];
  $('feedback').textContent =
    (extra ? 'Selbst entdeckt! ' : 'Gefunden! ') +
    name +
    (profile ? (last ? ' · +8 Münzen und +10 Rundenbonus. Insgesamt 50!' : ' · +8 Münzen!') : '!');
  refresh();
};
$('hunt').onclick = () => start('hunt');
$('free').onclick = () => start('free');
$('again').onclick = menu;
const full = $('fullscreen');
const root = document.documentElement;
if (document.fullscreenEnabled || document.webkitFullscreenEnabled) {
  full.hidden = false;
  full.onclick = async () => {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement)
        await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
    } catch {}
  };
  for (const event of ['fullscreenchange', 'webkitfullscreenchange'])
    document.addEventListener(event, () => {
      const active = !!(document.fullscreenElement || document.webkitFullscreenElement);
      full.textContent = active ? '⛶ Beenden' : '⛶ Vollbild';
      full.setAttribute('aria-pressed', String(active));
    });
}
