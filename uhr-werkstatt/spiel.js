const clockText = (minutes) =>
  String(Math.floor(minutes / 60) % 24).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
function dial(start, editable) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '-110 -110 220 220');
  svg.setAttribute('class', 'dial');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Analoge Uhr mit kurzem Stundenzeiger und langem Minutenzeiger');
  byId('scene').append(svg);
  function shape(tag, attrs) {
    const n = document.createElementNS(ns, tag);
    for (const [key, val] of Object.entries(attrs)) n.setAttribute(key, val);
    svg.append(n);
    return n;
  }
  shape('circle', { r: 103, fill: '#fff8e8', stroke: '#2d566f', 'stroke-width': 5 });
  for (let i = 0; i < 60; i++) {
    shape('line', {
      x1: 0,
      x2: 0,
      y1: -97,
      y2: i % 5 === 0 ? -87 : -93,
      stroke: '#516471',
      'stroke-width': i % 5 === 0 ? 3 : 1,
      transform: 'rotate(' + i * 6 + ')',
    });
    if (i % 5 === 0) {
      const theta = (i * Math.PI) / 30;
      shape('text', {
        x: 75 * Math.sin(theta),
        y: -75 * Math.cos(theta) + 5,
        'text-anchor': 'middle',
        'font-size': 16,
        fill: '#213a4c',
      }).textContent = i / 5 || 12;
    }
  }
  let value = start % 720;
  function hand(length, color, width, id) {
    const group = shape('g', { 'data-hand': id });
    for (const [stroke, w] of [
      [color, width],
      ['transparent', 20],
    ]) {
      const line = shape('line', {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: -length,
        stroke,
        'stroke-width': w,
        'stroke-linecap': 'round',
      });
      group.append(line);
    }
    return group;
  }
  const hour = hand(48, '#2d4c67', 8, 'hour'),
    minute = hand(69, '#bc4f27', 5, 'minute');
  shape('circle', { r: 4, fill: '#263a50', 'pointer-events': 'none' });
  function render() {
    hour.setAttribute('transform', 'rotate(' + value / 2 + ')');
    minute.setAttribute('transform', 'rotate(' + (value % 60) * 6 + ')');
  }
  render();
  if (editable) {
    let drag = null;
    function move(event) {
      if (!drag || drag.pointer !== event.pointerId) return;
      const point = svg.createSVGPoint();
      point.x = event.clientX;
      point.y = event.clientY;
      const p = point.matrixTransform(svg.getScreenCTM().inverse());
      if (Math.hypot(p.x, p.y) < 12) return;
      const turn = (Math.atan2(p.x, -p.y) / (2 * Math.PI) + 1) % 1;
      if (drag.hand === 'hour')
        value = ((Math.round(turn * 12 - (value % 60) / 60) + 12) % 12) * 60 + (value % 60);
      else {
        const next = Math.round(turn * 60) % 60;
        let delta = next - (value % 60);
        if (delta > 30) delta -= 60;
        if (delta < -30) delta += 60;
        value = (value + delta + 720) % 720;
      }
      render();
    }
    svg.onpointerdown = (event) => {
      const hit = event.target.closest('[data-hand]');
      if (!hit || drag) return;
      drag = { pointer: event.pointerId, hand: hit.dataset.hand };
      svg.setPointerCapture(event.pointerId);
    };
    svg.onpointermove = move;
    svg.onpointerup = (event) => {
      move(event);
      drag = null;
    };
    svg.onpointercancel = () => {
      drag = null;
    };
    const controls = element('div', '', byId('entry'), 'options');
    for (const [label, step] of [
      ['− Stunde', -60],
      ['+ Stunde', 60],
      ['− Minute', -1],
      ['+ Minute', 1],
    ]) {
      action(controls, label, () => {
        value = (value + step + 720) % 720;
        render();
      });
    }
  }
  return () => value;
}
runGame({
  settings: [
    [
      'mode',
      'Werkbank',
      [
        ['read', 'Uhr lesen'],
        ['set', 'Uhr stellen'],
        ['later', 'Zeit weiterdrehen'],
      ],
    ],
    levels,
  ],
  build({ mode, level }, index) {
    const unit = [30, 15, 5][Number(level) - 1];
    const hour = index % 2 === 0 ? rand(13, 20) : rand(6, 11);
    const time = hour * 60 + rand(0, 60 / unit - 1) * unit;
    if (mode === 'read') {
      dial(time, false);
      const choices = element('div', '', byId('entry'), 'options');
      const times = [time, time + 5, time + 60, (time + 720) % 1440];
      let answer;
      while (times.length) {
        const n = times.splice(rand(0, times.length - 1), 1)[0];
        const button = action(choices, clockText(n), () => {
          answer = n;
          for (const child of choices.children) child.setAttribute('aria-pressed', String(child === button));
        });
      }
      return {
        prompt: (hour >= 12 ? 'Es ist nach Mittag.' : 'Es ist vormittags.') + ' Welche Zeit zeigt die Uhr?',
        hint: () =>
          'Der kurze blaue Zeiger zeigt die Stunde, der lange orange die Minuten. Jede Zahl sind fünf Minuten.',
        correct: () => answer === time,
        success: 'Die Uhr zeigt ' + clockText(time) + ' Uhr.',
      };
    }
    const delta = pick(level === '1' ? [30, 60] : [10, 15, 20, 25, 45]);
    const target = mode === 'later' ? time + delta : time;
    const read = dial(mode === 'later' ? time : (time + 65) % 720, true);
    const m = time % 60,
      h = hour % 12 || 12;
    const phrase =
      m === 15
        ? 'Viertel nach ' + h
        : m === 30
          ? 'halb ' + ((h % 12) + 1)
          : m === 45
            ? 'Viertel vor ' + ((h % 12) + 1)
            : clockText(time) + ' Uhr';
    return {
      prompt:
        mode === 'later'
          ? 'Jetzt ist es ' + clockText(time) + ' Uhr. Stelle die Uhr ' + delta + ' Minuten weiter.'
          : 'Drehe die Zeiger auf ' + phrase + '.',
      hint: () =>
        mode === 'later'
          ? 'Je fünf Minuten wandert der lange Zeiger eine Zahl weiter.'
          : 'Der lange Zeiger soll auf ' + ((target % 60) / 5 || 12) + ' zeigen.',
      correct: () => read() === target % 720,
      success: 'Richtig eingestellt auf ' + clockText(target) + ' Uhr!',
    };
  },
});
