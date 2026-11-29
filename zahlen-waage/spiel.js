runGame({
  settings: [
    [
      'mode',
      'Aufgaben',
      [
        ['double', 'Verdoppeln'],
        ['half', 'Halbieren'],
        ['ten', 'Zum nächsten Zehner'],
        ['hundred', 'Zur 100'],
        ['blank', 'Fehlende Zahl'],
      ],
    ],
    levels,
  ],
  build({ mode, level }) {
    const limit = [20, 60, 100][Number(level) - 1];
    const a = rand(1, Math.floor(limit / 2)),
      b = rand(1, a);
    let target, left, right, prompt, hint;
    switch (mode) {
      case 'double':
        target = 2 * a;
        left = () => target;
        right = (n) => n;
        prompt = a + ' + ' + a + ' = ?';
        hint = 'Lege zweimal ' + a + ' zusammen.';
        break;
      case 'half':
        target = a;
        left = () => 2 * a;
        right = (n) => 2 * n;
        prompt = 'Die Hälfte von ' + 2 * a + ' ist …';
        hint = 'Suche zwei gleiche Zahlen, die zusammen ' + 2 * a + ' ergeben.';
        break;
      case 'ten':
      case 'hundred': {
        const end = mode === 'ten' ? 10 * rand(1, limit / 10) : 100;
        target = rand(1, mode === 'ten' ? 9 : limit - 1);
        left = () => end;
        right = (n) => end - target + n;
        prompt = end - target + ' + ? = ' + end;
        hint = 'Zähle von ' + (end - target) + ' bis ' + end + ' weiter.';
        break;
      }
      default:
        target = b;
        left = () => a + b;
        right = (n) => a + n;
        prompt = a + b + ' − ? = ' + a;
        hint = 'Wie viel fehlt von ' + a + ' bis ' + (a + b) + '?';
    }
    const beam = element('div', '', byId('scene'), 'beam');
    const lhs = element('span', String(left()), beam),
      rhs = element('span', '?', beam);
    element('div', '', byId('scene'), 'fulcrum');
    function tilt(n) {
      rhs.textContent = n === null ? '?' : String(right(n));
      const difference = right(n || 0) - Number(lhs.textContent);
      beam.style.transform = 'rotate(' + Math.max(-13, Math.min(13, difference * 2)) + 'deg)';
    }
    tilt(null);
    const input = numericEntry(tilt);
    return {
      prompt,
      correct: () => input.read() === target,
      type: input.type,
      hint: () => hint,
      success: 'Die Waage steht gerade! Die gesuchte Zahl ist ' + target + '.',
    };
  },
});
