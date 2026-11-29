(function () {
    'use strict';
    function el(id) { return document.getElementById(id); }
    var profiles = [];
    var db, device;
    var animals = ['🦊', '🐰', '🦁', '🐶', '🐱', '🐭', '🐹', '🐻', '🐼', '🐨', '🐯', '🐸', '🐵', '🦉', '🐧'];
    var avatar = animals[0];

    function avatarLabel(button, player) {
        button.textContent = '';
        if (player.avatarImage && /^data:image\/(png|jpeg|webp);base64,/i.test(player.avatarImage)) {
            var img = document.createElement('img');
            img.src = player.avatarImage;
            img.alt = '';
            button.appendChild(img);
        } else {
            var icon = document.createElement('span');
            icon.className = 'animal';
            icon.textContent = player.avatar;
            button.appendChild(icon);
        }
        var name = document.createElement('strong');
        name.textContent = player.name;
        button.appendChild(name);
    }

    function play(player) {
        var chip = el('switch-profile');
        avatarLabel(chip, player || {name:'Gast', avatar:'👤'});
        chip.setAttribute('aria-label', (player ? player.name : 'Gast') + ', Profil wechseln');
        chip.hidden = false;
        el('collection').hidden = false;
        el('profiles').hidden = true;
        document.dispatchEvent(new CustomEvent('burg-profile', {detail:player}));
        window.scrollTo(0, 0);
    }

    function showForm(open) {
        el('choose').hidden = open;
        el('create').hidden = !open;
        el('save-info').textContent = '';
    }
    function renderCards() {
        el('cards').textContent = '';
        profiles.forEach(function (player) {
            var card = document.createElement('button');
            avatarLabel(card, player);
            card.onclick = function () { play(player); };
            el('cards').appendChild(card);
        });
    }
    el('switch-profile').onclick = function () {
        document.body.classList.remove('playing');
        el('game').hidden = true;
        el('collection').hidden = true;
        el('switch-profile').hidden = true;
        el('profiles').hidden = false;
        showForm(false);
        (el('cards').firstElementChild || el('guest')).focus();
    };
    el('guest').onclick = function () { play(null); };
    el('add').onclick = function () { showForm(true); el('player-name').focus(); };
    el('cancel').onclick = function () { showForm(false); };
    animals.forEach(function (animal) {
        var button = document.createElement('button');
        button.type = 'button';
        button.textContent = animal;
        button.setAttribute('aria-pressed', String(animal === avatar));
        button.onclick = function () {
            el('animals').querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
            button.setAttribute('aria-pressed', 'true');
            avatar = animal;
        };
        el('animals').appendChild(button);
    });
    el('player-name').oninput = function () { el('save').disabled = !this.value.trim(); };
    el('create').onsubmit = async function (event) {
        event.preventDefault();
        var name = el('player-name').value.trim();
        if (!name || el('save').disabled) return;
        var id = name.toLowerCase();
        if (id.includes('/') || id === '.' || id === '..') {
            el('save-info').textContent = 'Wähle bitte einen anderen Namen.';
            return;
        }
        var chosenAvatar = avatar;
        el('create').inert = true;
        el('guest').disabled = true;
        el('save').disabled = true;
        try {
            var ref = db.collection('global_profiles').doc(id);
            // Firestore permits reading the profile only after linking this device.
            await device.set({linkedProfiles:firebase.firestore.FieldValue.arrayUnion(id)}, {merge:true});
            var player = await db.runTransaction(async function (tx) {
                var snap = await tx.get(ref);
                var data = snap.exists ? snap.data() : {
                    name:name, coins:0, activeTheme:'classic', unlockedThemes:['classic'], stickers:[],
                    albumBonusUnlocked:false, adventureStars:0, surpriseRewards:[], activePetId:null,
                    xp:0, treats:0, petLevels:{}, petOutfits:{}, petAccessories:[]
                };
                if (!snap.exists || data.avatar !== chosenAvatar) {
                    data.avatar = chosenAvatar;
                    tx.set(ref, data, {merge:true});
                }
                return Object.assign({}, data, {id:id});
            });
            profiles = profiles.filter(function (p) { return p.id !== id; }).concat(player);
            renderCards();
            el('player-name').value = '';
            el('animals').firstElementChild.click();
            play(player);
        } catch (err) {
            el('save-info').textContent = 'Das Profil konnte nicht verbunden werden. Prüfe den Namen und die Verbindung.';
        } finally {
            el('create').inert = false;
            el('guest').disabled = false;
            el('save').disabled = !el('player-name').value.trim();
        }
    };

    async function loadProfiles() {
        firebase.initializeApp({
            apiKey: 'AIzaSyAsJ-pcrHNgdmAJkM3PgLQt-WZMv1iyMrg',
            authDomain: 'zahlensafari.firebaseapp.com',
            projectId: 'zahlensafari',
            appId: '1:569809723706:web:7a1befeff13b36422c7003'
        });
        var login = await firebase.auth().signInAnonymously();
        db = firebase.firestore();
        device = db.collection('devices').doc(login.user.uid);
        var snap = await device.get();
        var ids = snap.exists && snap.data().linkedProfiles;
        if (ids && ids.length) {
            var records = await db.collection('global_profiles')
                .where(firebase.firestore.FieldPath.documentId(), 'in', ids.slice(0, 10)).get();
            records.forEach(function (doc) { profiles.push(Object.assign({}, doc.data(), {id:doc.id})); });
        }
        renderCards();
        el('profile-info').hidden = true;
        el('add').hidden = false;
        if (!profiles.length && !el('profiles').hidden) showForm(true);
    }
    loadProfiles().catch(function () {
        el('profile-info').textContent = 'Deine Safari-Profile konnten nicht geladen werden.';
    });
})();
