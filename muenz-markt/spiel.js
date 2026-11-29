const money = (cents) => (cents / 100).toFixed(2).replace('.', ',') + ' €';
runGame({
  settings: [
    [
      'mode',
      'Am Marktstand',
      [
        ['pay', 'Passend bezahlen'],
        ['change', 'Rückgeld geben'],
      ],
    ],
    levels,
  ],
  build({ mode, level }) {
    const price = level === '1' ? 100 * rand(1, 9) : level === '2' ? 5 * rand(5, 195) : rand(11, 989);
    const change = mode === 'change',
      target = change ? 1000 - price : price;
    const scene = byId('scene');
    element(
      'p',
      pick(['🍎 Apfelkorb', '🧸 Kuscheltier', '🥨 Brezeltüte', '🧃 Saftflasche']) + ' · ' + money(price),
      scene,
    );
    if (change) element('div', '10 EURO', scene, 'banknote');
    const counter = element('div', '', scene, 'counter');
    const amount = element('strong', '', counter);
    const pile = element('div', '', counter, 'pile');
    const wallet = element('div', '', scene, 'wallet');
    let total = 0;
    const placed = [];
    function show() {
      amount.textContent =
        'Auf dem Tresen: ' +
        money(total) +
        (placed.length ? ' · ' + placed.length + ' Münze' + (placed.length === 1 ? '' : 'n') : '');
      pile.replaceChildren();
      for (const value of new Set(placed)) {
        const label = value >= 100 ? value / 100 + ' €' : value + ' ct';
        element('span', placed.filter((c) => c === value).length + ' × ' + label, pile);
      }
    }
    show();
    for (const coin of level === '1' ? [200, 100] : [200, 100, 50, 20, 10, 5, 2, 1]) {
      const button = action(wallet, coin >= 100 ? coin / 100 + ' €' : coin + ' ct', () => {
        placed.push(coin);
        total += coin;
        show();
      });
      button.className = 'coin';
    }
    action(byId('entry'), '↶ Letzte Münze zurück', () => {
      total -= placed.pop() || 0;
      show();
    });
    return {
      prompt: change
        ? 'Der Kunde zahlt mit 10 €. Lege sein Rückgeld auf den Tresen.'
        : 'Lege den Preis passend auf den Tresen.',
      correct: () => total === target,
      hint: () =>
        total > target
          ? 'Auf dem Tresen liegt zu viel. Nimm eine Münze zurück.'
          : change
            ? 'Ergänze von ' + money(price) + ' bis 10 €. Beginne mit dem nächsten vollen Euro.'
            : 'Lege zuerst die ganzen Euro. Ergänze dann die Cent.',
      success: change
        ? money(price) + ' + ' + money(target) + ' = 10,00 €. Das Rückgeld stimmt!'
        : money(target) + ' – genau bezahlt!',
    };
  },
});
