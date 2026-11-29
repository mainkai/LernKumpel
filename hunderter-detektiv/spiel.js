runGame({
  settings: [
    [
      'mode',
      'Spur',
      [
        ['path', 'Weg auf der Hundertertafel'],
        ['piece', 'Tafel-Puzzleteil'],
        ['line', 'Zahlenstrahl-Hüpfer'],
      ],
    ],
    levels,
  ],
  build({ mode, level }) {
    const scene = byId('scene');
    if (mode === 'line') {
      const target = rand(1, 99),
        tolerance = 4 - Number(level);
      const labels = element('div', '', scene, 'scale-labels');
      const marks = level === '1' ? [0, 25, 50, 75, 100] : level === '2' ? [0, 50, 100] : [0, 100];
      for (const mark of marks) element('span', String(mark), labels);
      const rail = element('input', undefined, scene, 'rail');
      rail.type = 'range';
      rail.min = 0;
      rail.max = 100;
      rail.value = 0;
      rail.setAttribute('aria-label', 'Position auf dem Zahlenstrahl');
      let jumped = false;
      rail.oninput = rail.onpointerdown = () => {
        jumped = true;
      };
      return {
        prompt: 'Tippe auf die Stelle für ' + target + '.',
        correct: () => jumped && Math.abs(Number(rail.value) - target) <= tolerance,
        hint: () =>
          target === 50
            ? 'Die 50 liegt genau in der Mitte.'
            : 'Die ' + target + ' liegt ' + (target < 50 ? 'links' : 'rechts') + ' von der Mitte (50).',
        get success() {
          return 'Dein Sprung landete auf ' + rail.value + '. Gesucht war ' + target + '.';
        },
      };
    }
    if (mode === 'piece') {
      const center = rand(1, 8) * 10 + rand(2, 9);
      const offsets = [-11, -10, -9, -1, 0, 1, 9, 10, 11];
      const target = level === '1' ? pick([-1, 1]) : pick(offsets.filter((n) => n !== 0));
      const grid = element('div', '', scene, 'fragment');
      for (const n of offsets)
        element('span', n === target ? '?' : level === '3' && n !== 0 ? '·' : center + n, grid);
      const input = numericEntry();
      return {
        prompt: 'Welche Zahl fehlt am Fragezeichen?',
        correct: () => input.read() === center + target,
        type: input.type,
        hint: () => 'Starte bei ' + center + '. Eine Reihe tiefer bedeutet +10, ein Feld nach links −1.',
        success: 'Am Fragezeichen steht ' + (center + target) + '.',
      };
    }
    const row = rand(0, 9),
      col = rand(0, 9);
    function move(pos, max) {
      const sign = pos < 5 ? 1 : -1;
      return sign * rand(1, max);
    }
    const dy = move(row, Number(level)),
      dx = move(col, Number(level));
    const start = row * 10 + col + 1,
      target = start + 10 * dy + dx;
    const grid = element('div', '', scene, 'tableau');
    let selected;
    for (let n = 1; n <= 100; n++) {
      const button = action(grid, n === start || (n % 10 === 1 && level !== '3') ? String(n) : '·', () => {
        if (selected) selected.setAttribute('aria-pressed', 'false');
        selected = button;
        button.setAttribute('aria-pressed', 'true');
      });
      button.dataset.number = n;
      button.setAttribute(
        'aria-label',
        n === start ? 'Start ' + n : 'Zeile ' + Math.ceil(n / 10) + ', Spalte ' + (((n - 1) % 10) + 1),
      );
      if (n === start) button.className = 'origin';
    }
    return {
      prompt:
        '🔎 Von ' +
        start +
        ' aus ' +
        Math.abs(dy) +
        ' nach ' +
        (dy > 0 ? 'unten' : 'oben') +
        ', dann ' +
        Math.abs(dx) +
        ' nach ' +
        (dx > 0 ? 'rechts' : 'links') +
        '. Tippe das Ziel an.',
      correct: () => Number(selected?.dataset.number) === target,
      hint: () => 'Nach dem ersten Teil bist du bei ' + (start + 10 * dy) + '. Gehe jetzt waagerecht weiter.',
      finish: () => {
        selected.textContent = target;
      },
      success: 'Spur gefunden! Dein Ziel ist die ' + target + '.',
    };
  },
});
