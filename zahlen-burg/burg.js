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

    var answer = '';
    var limit, stage, stones, tasks, changed, previous, roundProfile;
    var rows = [[5], [3, 4], [0, 1, 2]];
    var names = ['unten links', 'unten in der Mitte', 'unten rechts', 'in der zweiten Reihe links', 'in der zweiten Reihe rechts', 'ganz oben'];

    function draw(values, blanks) {
        var board = el('wall');
        board.textContent = '';
        rows.forEach(function (row) {
            var line = document.createElement('div');
            line.className = 'row';
            row.forEach(function (index) {
                var brick = document.createElement('span');
                var missing = blanks.indexOf(index);
                brick.className = 'brick' + (missing === 0 ? ' active' : missing > 0 ? ' missing' : '');
                brick.textContent = missing === 0 ? '?' : missing > 0 ? '·' : values[index];
                if (stage === 3 && values === stones && missing < 0 && previous[index] !== values[index]) {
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
        el('intro').textContent = 'Baue drei Zahlenmauern und hol dir eine Burgfahne!';
        el('progress').textContent = 'So geht’s';
        draw(wall(1, 2, 3), []);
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
        el('progress').textContent = 'Mauer ' + stage + ' von 3';
        el('title').textContent = ['Baue nach oben!', 'Finde den Grundstein!', 'Werde Mauerforscher!'][stage - 1];
        if (stage < 3) {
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
        if (target === 0) return 'Links stehen zusammen ' + stones[3] + '. Rechne ' + stones[3] + ' − ' + stones[1] + '.';
        if (target === 2) return 'Rechts stehen zusammen ' + stones[4] + '. Rechne ' + stones[4] + ' − ' + stones[1] + '.';
        var lower = target === 5 ? 3 : target - 3;
        return 'Schau unter das Fragezeichen. Wie viel ist ' + stones[lower] + ' + ' + stones[lower + 1] + '?';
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
            el('feedback').textContent = 'Unten ' + names[changed].replace('unten ', '') + ' wurde aus ' +
                previous[changed] + ' eine ' + stones[changed] + '. Oben hattest du zuerst ' +
                previous[3] + ' + ' + previous[4] + ' = ' + previous[5] + '. Jetzt hast du ' +
                stones[3] + ' + ' + stones[4] + ' = ' + stones[5] + (changed === 1 ? '. Das sind 2 mehr.' : '. Das ist 1 mehr.');
            if (roundProfile) creditCoins();
        } else {
            el('title').textContent = 'Deine Mauer steht!';
            el('feedback').textContent = stones[3] + ' + ' + stones[4] + ' = ' + stones[5] + '. Der Deckstein passt.';
        }
        el('next').textContent = stage === 3 ? 'Noch eine Runde' : 'Nächste Mauer →';
        el('next').hidden = false;
        el('next').focus({ preventScroll: true });
    }

    function creditCoins() {
        var reward = el('reward');
        el('retry').hidden = true;
        el('next').disabled = true;
        reward.hidden = false;
        reward.textContent = '6 Münzen werden gutgeschrieben …';
        var db = firebase.firestore();
        var profileRef = db.collection('global_profiles').doc(roundProfile.id);
        db.runTransaction(async function (transaction) {
            var profile = await transaction.get(profileRef);
            transaction.update(profileRef, { coins: profile.data().coins + 6 });
        }).then(function () {
                reward.textContent = '🪙 6 Münzen für ' + roundProfile.name + '!';
                el('next').disabled = false;
            }).catch(function () {
                reward.textContent = 'Die Gutschrift hat nicht geklappt. Versuche es noch einmal.';
                el('next').disabled = false;
                el('retry').hidden = false;
            });
    }
    el('retry').onclick = creditCoins;

    function selectProfile() {
        var picker = el('profile');
        var ready = !!picker.value;
        el('setup').querySelectorAll('[data-limit]').forEach(function (button) { button.disabled = !ready; });
    }
    el('profile').onchange = selectProfile;

    el('setup').addEventListener('click', function (event) {
        var selected = event.target.getAttribute('data-limit');
        if (!selected || !el('profile').value) return;
        var option = el('profile').selectedOptions[0];
        roundProfile = option.dataset.id ? { id: option.dataset.id, name: option.dataset.name } : null;
        el('retry').hidden = true;
        el('reward').hidden = true;
        document.body.classList.add('playing');
        limit = Number(selected);
        stage = 1;
        el('setup').hidden = true;
        el('play').hidden = false;
        el('intro').textContent = 'Rechnen bis ' + limit;
        startStage();
        window.scrollTo(0, 0);
    });
    el('hint').onclick = function () { el('feedback').textContent = hint(); };

    function enterKey(key) {
        if (el('controls').hidden || el('play').hidden) return;
        if (key === 'check') {
            if (!answer) return;
            if (Number(answer) === stones[tasks[0]]) {
                acceptAnswer();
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
        if (el('play').hidden || el('controls').hidden || event.ctrlKey || event.metaKey || event.altKey) return;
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
        if (stage === 3) { menu(); el('profile').focus({ preventScroll: true }); }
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
