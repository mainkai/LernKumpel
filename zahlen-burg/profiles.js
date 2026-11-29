(function () {
    'use strict';
    var picker = document.getElementById('profile');
    var info = document.getElementById('profile-info');
    function guestMode(message) {
        info.textContent = message;
        document.getElementById('link-profile').hidden = false;
        picker.value = 'guest';
        picker.dispatchEvent(new Event('change'));
    }

    async function loadProfiles() {
        firebase.initializeApp({
            apiKey: 'AIzaSyAsJ-pcrHNgdmAJkM3PgLQt-WZMv1iyMrg',
            authDomain: 'zahlensafari.firebaseapp.com',
            projectId: 'zahlensafari',
            appId: '1:569809723706:web:7a1befeff13b36422c7003'
        });
        var login = await firebase.auth().signInAnonymously();
        var db = firebase.firestore();
        var device = await db.collection('devices').doc(login.user.uid).get();
        var ids = device.exists && device.data().linkedProfiles;
        if (ids && ids.length) {
            var profiles = await db.collection('global_profiles')
                .where(firebase.firestore.FieldPath.documentId(), 'in', ids.slice(0, 10)).get();
            profiles.forEach(function (doc) {
                var data = doc.data();
                var option = new Option(data.avatar + ' ' + data.name, 'profile:' + doc.id);
                option.dataset.id = doc.id;
                option.dataset.name = data.name;
                picker.add(option);
            });
            if (!profiles.empty) {
                info.textContent = 'Mit deinem Profil bekommst du 6 Münzen für drei fertige Mauern.';
                if (!picker.value && profiles.size === 1) picker.selectedIndex = 2;
                picker.dispatchEvent(new Event('change'));
                return;
            }
        }
        guestMode('Auf diesem Gerät ist noch kein Safari-Profil verbunden.');
    }
    loadProfiles().catch(function () {
        guestMode('Deine Safari-Profile konnten nicht geladen werden. Du kannst als Gast spielen.');
    });
})();
