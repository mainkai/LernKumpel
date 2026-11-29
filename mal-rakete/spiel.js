runGame({
  settings: [
    [
      'mode',
      'Flug',
      [
        ['start', 'Start · Malnehmen'],
        ['swap', 'Tauschaufgaben'],
        ['back', 'Rückflug · Teilen'],
      ],
    ],
    [
      'row',
      'Reihe',
      [
        ['core', 'Kernaufgaben (1, 2, 5, 10)'],
        ['all', 'Alle Reihen'],
        ...Array.from({ length: 10 }, (_, i) => [String(i + 1), i + 1 + 'er-Reihe']),
      ],
    ],
    levels,
  ],
  build({ mode, row, level }, index) {
    const a = row === 'core' ? pick([1, 2, 5, 10]) : row === 'all' ? rand(1, 10) : Number(row);
    const b = rand(level === '3' ? 5 : 1, level === '1' ? 5 : 10),
      product = a * b;
    const rows = mode === 'swap' ? b : a,
      cols = mode === 'swap' ? a : b;
    const scene = byId('scene');
    const rocket = element('div', '🚀', scene);
    rocket.style.fontSize = '2rem';
    const gauge = element('p', '', scene, 'fuel');
    function fuel(n) {
      gauge.textContent = '▰'.repeat(n) + '▱'.repeat(5 - n);
      gauge.setAttribute('aria-label', n + ' von 5 Treibstoffzellen');
    }
    fuel(index - 1);
    const dots = element('div', '', scene, 'dots');
    dots.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)';
    for (let i = 0; i < product; i++) element('i', '', dots);
    dots.setAttribute('aria-label', rows + ' Reihen mit je ' + cols + ' Punkten');
    dots.hidden = level !== '1';
    const input = numericEntry();
    const divided = mode === 'back',
      target = divided ? b : product;
    const equation = divided ? product + ' : ' + a : rows + ' · ' + cols;
    return {
      prompt:
        mode === 'swap' ? 'Tausche ' + a + ' · ' + b + '. Wie viel ist ' + equation + '?' : equation + ' = ?',
      type: input.type,
      correct: () => input.read() === target,
      hint: () => {
        dots.hidden = false;
        return divided
          ? 'Verteile ' + product + ' Punkte auf ' + a + ' Reihen. Wie viele liegen in jeder Reihe?'
          : 'Zähle in ' + cols + 'er-Schritten. Jede der ' + rows + ' Reihen zählt einmal.';
      },
      success:
        equation +
        ' = ' +
        target +
        '. ' +
        (index === 5 ? 'Alle Zellen voll. Die Rakete startet!' : 'Eine Treibstoffzelle ist voll!'),
      finish: () => {
        fuel(index);
        if (index === 5) rocket.classList.add('liftoff');
      },
    };
  },
});
