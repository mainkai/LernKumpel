(function () {
    'use strict';
    function el(id) { return document.getElementById(id); }
    function random(max) { return Math.floor(Math.random() * (max + 1)); }
    function wall(a, b, c) { return [a, b, c, a + b, b + c, a + 2 * b + c]; }

    var flags = ['🚩', '🏁', '🎏', '🏳️‍🌈'];
    var storageKey = 'lernkumpel.zahlenBurg.fahnen';
    var count = 0;
    function savedFlags() {
        try { return Math.max(0, parseInt(localStorage.getItem(storageKey), 10) || 0); }
        catch (err) { return 0; }
    }
    function showCollection() {
        el('collection').textContent = '🚩 ' + count + (count === 1 ? ' Burgfahne' : ' Burgfahnen');
    }

    var roundCoins, pendingStone = false, paying = false;
    var answer = '';
    var limit, stage, stones, tasks, changed, previous, roundProfile;
    var mode, puzzle, seen;
    var classicRows = [[5], [3, 4], [0, 1, 2]];
    var classicNames = ['unten links', 'unten in der Mitte', 'unten rechts', 'in der zweiten Reihe links', 'in der zweiten Reihe rechts', 'ganz oben'];

    var rows, names;
    function preview() {
        mode = el('mode').value;
        stage = 0;
        rows = mode === 'classic' ? classicRows : mode === 'tower' ? [[9],[7,8],[4,5,6],[0,1,2,3]] : [[0,1,2,3,4,5]];
        names = mode === 'classic' ? classicNames : mode === 'tower' ?
            ['unten links','unten Mitte links','unten Mitte rechts','unten rechts','zweite Reihe links','zweite Reihe Mitte','zweite Reihe rechts','dritte Reihe links','dritte Reihe rechts','ganz oben'] :
            ['innen oben','innen links','innen rechts','außen links','außen rechts','außen unten'];
        el('wall').className = mode;
        el('difficulty').hidden = mode === 'classic';
        el('rule').textContent = mode === 'triangle' ? 'An jeder Seite gilt: Die beiden Zahlen innen ergeben die Zahl außen.' :
            'Zwei Steine nebeneinander ergeben zusammen den Stein darüber.';
        draw(mode === 'classic' ? wall(1,2,3) : mode === 'tower' ? [1,2,3,1,3,5,4,8,9,17] : [2,3,4,5,6,7], []);
    }
    el('mode').onchange = preview;

    function draw(values, blanks) {
        var board = el('wall');
        board.textContent = '';
        if (mode === 'triangle') {
            var outline = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            outline.setAttribute('viewBox', '0 0 300 200');
            outline.setAttribute('aria-hidden', 'true');
            outline.innerHTML = '<path d="M150 5 L255 154 H45 Z M97 81 L150 106 L203 81 M150 106 V154" fill="none" stroke="#87664b" stroke-width="3"/>';
            board.appendChild(outline);
        }
        rows.forEach(function (row) {
            var line = document.createElement('div');
            line.className = 'row';
            row.forEach(function (index) {
                var brick = document.createElement('span');
                var missing = blanks.indexOf(index);
                brick.className = 'brick' + (missing === 0 ? ' active' : missing > 0 ? ' missing' : '');
                brick.textContent = missing === 0 ? '?' : missing > 0 ? '·' : values[index];
                if (mode === 'classic' && stage === 3 && values === stones && missing < 0 && previous[index] !== values[index]) {
                    var before = document.createElement('small');
                    before.textContent = previous[index] + ' → ';
                    brick.prepend(before);
                    brick.classList.add('changed');
                }
                if (missing === 0) {
                    brick.id = 'active-stone';
                    brick.tabIndex = -1;
                    brick.setAttribute('role', 'status');
                }
                brick.setAttribute('aria-label', 'Stein ' + names[index] + ', ' + (missing < 0 ? values[index] : 'gesucht'));
                line.appendChild(brick);
            });
            board.appendChild(line);
        });
    }

    function menu() {
        document.body.classList.remove('playing');
        el('setup').hidden = false;
        el('play').hidden = true;
        el('intro').textContent = 'Löse drei Aufgaben und hol dir eine Burgfahne!';
        el('progress').textContent = 'So geht’s';
        preview();
    }

    function newWall() {
        // Leave room for the explorer challenge to increase the middle stone.
        var max = limit - 2;
        var b = 1 + random(Math.floor(max / 3) - 1);
        var a = random(max - 2 * b);
        var c = random(max - 2 * b - a);
        return wall(a, b, c);
    }

    function startStage() {
        el('progress').textContent = (mode === 'triangle' ? 'Dreieck ' : 'Mauer ') + stage + ' von 3';
        el('title').textContent = ['Baue nach oben!', 'Finde den Grundstein!', 'Werde Mauerforscher!'][stage - 1];
        if (mode !== 'classic') {
            do {
                puzzle = burgPuzzle(mode, limit, el('level').value === 'inverse', random);
            } while (seen.indexOf(puzzle.values.join(',')) !== -1);
            stones = puzzle.values;
            seen.push(stones.join(','));
            tasks = puzzle.steps.map(function (step) { return step[0]; });
            el('title').textContent = mode === 'triangle' ? 'Fülle das Dreieck!' : 'Baue die hohe Mauer!';
            el('prompt').textContent = el('rule').textContent;
        } else if (stage < 3) {
            stones = newWall();
            if (stage === 1) tasks = [3, 4, 5];
            else tasks = random(1) ? [0, 4, 5] : [2, 3, 5];
            el('prompt').textContent = stage === 1 ? 'Zähle die beiden Steine unter dem Fragezeichen zusammen.' :
                'Welche Zahl fehlt unten? Der Stein darüber hilft dir.';
        } else {
            previous = stones.slice();
            changed = random(2);
            stones[changed]++;
            stones = wall(stones[0], stones[1], stones[2]);
            tasks = [5];
            el('prompt').textContent = 'Eben stand oben ' + previous[5] + '. Der Stein ' + names[changed] +
                ' ist um 1 gewachsen. Welche Zahl steht jetzt oben?';
        }
        el('next').hidden = true;
        el('controls').hidden = false;
        ask();
    }

    function ask() {
        draw(stones, tasks);
        el('feedback').textContent = '';
        answer = '';
    }

    function hint() {
        var target = tasks[0];
        if (mode !== 'classic') {
            var step = puzzle.steps.find(function (s) { return s[0] === target; });
            return 'Für das Fragezeichen rechne ' + stones[step[1]] + ' ' + step[2] + ' ' + stones[step[3]] + '.';
        }
        if (target === 0) return 'Links stehen zusammen ' + stones[3] + '. Rechne ' + stones[3] + ' − ' + stones[1] + '.';
        if (target === 2) return 'Rechts stehen zusammen ' + stones[4] + '. Rechne ' + stones[4] + ' − ' + stones[1] + '.';
        var lower = target === 5 ? 3 : target - 3;
        return 'Schau unter das Fragezeichen. Wie viel ist ' + stones[lower] + ' + ' + stones[lower + 1] + '?';
    }

    function lastEquation() {
        var step = puzzle.steps[puzzle.steps.length - 1];
        return stones[step[1]] + ' ' + step[2] + ' ' + stones[step[3]] + ' = ' + stones[step[0]] + '.';
    }

    function finishWall() {
        draw(stones, []);
        el('controls').hidden = true;
        el('prompt').textContent = '';
        if (stage === 3) {
            count = Math.max(count, savedFlags()) + 1;
            try { localStorage.setItem(storageKey, String(count)); } catch (err) { /* Session still playable. */ }
            showCollection();
            el('title').textContent = flags[(count - 1) % flags.length] + ' Deine Burgfahne ist da!';
            el('feedback').textContent = mode !== 'classic' ? lastEquation() : 'Unten ' + names[changed].replace('unten ', '') + ' wurde aus ' +
                previous[changed] + ' eine ' + stones[changed] + '. Oben hattest du zuerst ' +
                previous[3] + ' + ' + previous[4] + ' = ' + previous[5] + '. Jetzt hast du ' +
                stones[3] + ' + ' + stones[4] + ' = ' + stones[5] + (changed === 1 ? '. Das sind 2 mehr.' : '. Das ist 1 mehr.');
        } else {
            el('title').textContent = mode === 'triangle' ? 'Dein Dreieck ist fertig!' : 'Deine Mauer steht!';
            el('feedback').textContent = mode !== 'classic' ? lastEquation() : stones[3] + ' + ' + stones[4] + ' = ' + stones[5] + '. Der Deckstein passt.';
        }
        el('next').textContent = stage === 3 ? 'Noch eine Runde' : 'Weiter →';
        el('next').hidden = false;
        el('next').focus({ preventScroll: true });
    }

    async function creditCoins() {
        if (paying || !pendingStone) return;
        paying = true;
        var last = stage === 3 && tasks.length === 1;
        var amount = 5 + (last ? 10 : 0);
        el('feedback').textContent = '🪙 Münzen werden gutgeschrieben …';
        el('retry').hidden = true;
        el('switch-profile').disabled = true;
        try {
            await creditMathCoins(roundProfile.id, amount);
        } catch (err) {
            el('feedback').textContent = 'Die Gutschrift hat nicht geklappt.';
            el('retry').hidden = false;
            return;
        } finally {
            paying = false;
            el('switch-profile').disabled = false;
        }
        pendingStone = false;
        roundCoins += amount;
        acceptAnswer();
        if (last) {
            el('reward').textContent = '🪙 +5 und +10 Rundenbonus! Insgesamt ' + roundCoins + ' Münzen.';
            el('reward').hidden = false;
        } else {
            el('feedback').textContent += ' 🪙 +5';
        }
    }
    el('retry').onclick = creditCoins;

    document.addEventListener('burg-profile', function (event) {
        roundProfile = event.detail;
        el('game').hidden = false;
        menu();
        el('setup').querySelector('button').focus({ preventScroll: true });
    });
    el('setup').addEventListener('click', function (event) {
        var selected = event.target.getAttribute('data-limit');
        if (!selected) return;
        el('retry').hidden = true;
        el('reward').hidden = true;
        document.body.classList.add('playing');
        limit = Number(selected);
        pendingStone = false;
        roundCoins = 0;
        seen = [];
        stage = 1;
        el('setup').hidden = true;
        el('play').hidden = false;
        el('intro').textContent = 'Rechnen bis ' + limit;
        startStage();
        window.scrollTo(0, 0);
    });
    el('hint').onclick = function () { el('feedback').textContent = hint(); };

    function enterKey(key) {
        if (pendingStone || el('controls').hidden || el('play').hidden) return;
        if (key === 'check') {
            if (!answer) return;
            if (Number(answer) === stones[tasks[0]]) {
                if (roundProfile) {
                    pendingStone = true;
                    creditCoins();
                } else acceptAnswer();
                return;
            }
            el('feedback').textContent = 'Versuch es noch einmal. ' + hint();
            answer = '';
        } else if (key === 'erase') {
            answer = answer.slice(0, -1);
        } else if (answer.length < 3) {
            answer = answer === '0' ? key : answer + key;
        }
        var active = el('active-stone');
        active.textContent = answer || '?';
        active.setAttribute('aria-label', 'Stein ' + names[tasks[0]] + ', ' + (answer || 'gesucht'));
    }

    el('keypad').onclick = function (event) {
        if (event.target.tagName === 'BUTTON') {
            enterKey(event.target.getAttribute('data-key') || event.target.textContent);
        }
    };
    document.addEventListener('keydown', function (event) {
        if (el('game').hidden || el('play').hidden || el('controls').hidden || event.ctrlKey || event.metaKey || event.altKey) return;
        var key = event.key;
        if (/^[0-9]$/.test(key)) {
            el('active-stone').focus({ preventScroll: true });
            enterKey(key);
        }
        else if (key === 'Backspace') enterKey('erase');
        else if (key === 'Enter' && !event.target.closest('button, a')) enterKey('check');
        else return;
        event.preventDefault();
    });

    function acceptAnswer() {
        tasks.shift();
        if (tasks.length) {
            ask();
            el('prompt').textContent = 'Welche Zahl gehört auf den nächsten Stein?';
            el('feedback').textContent = 'Richtig! Dein Stein sitzt.';
        } else finishWall();
    }
    el('next').onclick = function () {
        if (stage === 3) { menu(); el('setup').querySelector('button').focus({ preventScroll: true }); }
        else { stage++; startStage(); }
    };

    var root = document.documentElement;
    var fullButton = el('fullscreen');
    var requestFull = root.requestFullscreen || root.webkitRequestFullscreen;
    if (requestFull && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
        fullButton.hidden = false;
        function syncFullscreen() {
            var active = !!(document.fullscreenElement || document.webkitFullscreenElement);
            fullButton.setAttribute('aria-pressed', String(active));
            fullButton.textContent = active ? '⛶ Beenden' : '⛶ Vollbild';
        }
        document.addEventListener('fullscreenchange', syncFullscreen);
        document.addEventListener('webkitfullscreenchange', syncFullscreen);
        fullButton.onclick = function () {
            var active = document.fullscreenElement || document.webkitFullscreenElement;
            var result = active ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : requestFull.call(root);
            if (result && result.catch) result.catch(syncFullscreen);
        };
    }
    count = savedFlags();
    showCollection();
    menu();
})();
