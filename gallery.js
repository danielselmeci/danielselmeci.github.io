/* Photo viewer for the photography page */
(function () {
    var photos = [{"title": "Golden Capitolio", "src": "../images/photography/daniel-selmeci-golden-capitolio-havana-large.webp?v=2", "alt": "The golden dome of El Capitolio in Havana under soft evening clouds, with the bronze angel of the Gran Teatro and a Cuban flag in front", "story": "The renovated gold dome catching the last warm light, with the bronze angel of the Gran Teatro rising in front of it.", "place": "El Capitolio · Havana, Cuba", "date": "April 2024", "settings": "Nikon D780 · Sigma 150–600mm · 150mm · f/5.6 · 1/500s · ISO 200", "coords": "23.1352° N, 82.3596° W", "map": "https://www.openstreetmap.org/?mlat=23.1352&mlon=-82.3596#map=17/23.1352/-82.3596", "slug": "golden-capitolio-havana", "thumb": "../images/photography/daniel-selmeci-golden-capitolio-havana-800.webp?v=2", "note": ""}, {"title": "The Telephone Tower", "src": "../images/photography/daniel-selmeci-telephone-tower-havana-large.webp?v=3", "alt": "Ornate tower of the old telephone company building in Havana glowing warm above a weathered facade", "story": "The ornate crown of the 1927 telephone building glows above a weathered, peeling facade: Havana’s beauty and decay in one frame.", "place": "Edificio de Teléfonos · Havana, Cuba", "date": "April 2024", "settings": "Nikon D780 · Sigma 150–600mm · 360mm · f/5.6 · 1/500s · ISO 280", "coords": "23.1363° N, 82.3576° W", "map": "https://www.openstreetmap.org/?mlat=23.1363&mlon=-82.3576#map=17/23.1363/-82.3576", "slug": "telephone-tower-havana", "thumb": "../images/photography/daniel-selmeci-telephone-tower-havana-800.webp?v=3", "note": ""}, {"title": "Hobart at Dusk", "src": "../images/photography/daniel-selmeci-hobart-at-dusk-san-francisco-large.webp?v=2", "alt": "The historic Hobart Building in San Francisco in warm dusk light between modern glass towers", "story": "A 1914 tower holding its ground between glass and steel on Market Street, lit warm against the cool blue of dusk.", "place": "Hobart Building, Market Street · San Francisco, United States", "date": "September 2023", "settings": "Nikon D780 · Sigma 150–600mm · 150mm · f/5 · 1/250s · ISO 14400", "coords": "37.7891° N, 122.4016° W", "map": "https://www.openstreetmap.org/?mlat=37.7891&mlon=-122.4016#map=17/37.7891/-122.4016", "slug": "hobart-at-dusk-san-francisco", "thumb": "../images/photography/daniel-selmeci-hobart-at-dusk-san-francisco-800.webp?v=2", "note": ""}, {"title": "Beaux-Arts on Market", "src": "../images/photography/daniel-selmeci-beaux-arts-on-market-san-francisco-large.webp", "alt": "The ornate Beaux-Arts tower of the Humboldt Bank Building with its red dome, between blue glass skyscrapers under a warm cloudy sky", "story": "The carved stone and red dome of the 1908 Humboldt Bank Building, squeezed between the glass towers of Market Street.", "place": "Humboldt Bank Building, Market Street · San Francisco, United States", "date": "September 2023", "settings": "Nikon D780 · Sigma 150–600mm · 220mm · f/5.3 · 1/800s · ISO 250", "coords": "37.7856° N, 122.4054° W", "map": "https://www.openstreetmap.org/?mlat=37.7856&mlon=-122.4054#map=17/37.7856/-122.4054", "slug": "beaux-arts-on-market-san-francisco", "thumb": "../images/photography/daniel-selmeci-beaux-arts-on-market-san-francisco-800.webp", "note": ""}, {"title": "Gold Above the Frost", "src": "../images/photography/daniel-selmeci-gold-above-the-frost-berlin-large.webp", "alt": "Aerial view of the golden Victory Column in Berlin above the frost-covered trees of the Tiergarten on a foggy winter morning", "story": "A frozen December morning from above: the gilded Victoria shines over the frost-white Tiergarten, with the avenue leading into the fog.", "place": "Victory Column, Tiergarten · Berlin, Germany", "date": "December 2022", "settings": "DJI Mavic 2 Pro (Hasselblad L1D-20c) · 28mm · f/4.5 · 1/120s · ISO 100 · −0.7 EV", "coords": "52.5145° N, 13.3501° E", "map": "https://www.openstreetmap.org/?mlat=52.5145&mlon=13.3501#map=17/52.5145/13.3501", "slug": "gold-above-the-frost-berlin", "thumb": "../images/photography/daniel-selmeci-gold-above-the-frost-berlin-900.webp", "note": ""}, {"title": "The Blue Spring", "src": "../images/photography/daniel-selmeci-the-blue-spring-blaubeuren-large.webp", "alt": "Aerial view of the Blautopf spring in Blaubeuren, a deep turquoise pool surrounded by dense green forest and red-roofed mill buildings", "story": "Straight down onto the Blautopf: the karst spring glows turquoise in the middle of the forest, with the old mill roofs at its outflow.", "place": "Blautopf · Blaubeuren, Germany", "date": "Not recorded", "settings": "DJI Mavic 2 Pro (Hasselblad L1D-20c) · 10.26mm (28mm equiv.) · f/4 · 1/100s · ISO 100", "coords": "48.4173° N, 9.7848° E", "map": "https://www.openstreetmap.org/?mlat=48.4173&mlon=9.7848#map=17/48.4173/9.7848", "slug": "the-blue-spring-blaubeuren", "thumb": "../images/photography/daniel-selmeci-the-blue-spring-blaubeuren-900.webp", "note": ""}, {"title": "Red in the Blue", "src": "../images/photography/daniel-selmeci-red-in-the-blue-blaubeuren-large.webp", "alt": "A single red yew berry hanging from a branch, with the turquoise water of the Blautopf behind it", "story": "One red yew berry against the turquoise of the spring, the only warm colour in the frame.", "place": "Blautopf · Blaubeuren, Germany", "date": "August 2022", "settings": "Nikon D780 · Sigma 150–600mm · 600mm · f/6.3 · 1/250s · ISO 2200", "coords": "48.4173° N, 9.7848° E", "map": "https://www.openstreetmap.org/?mlat=48.4173&mlon=9.7848#map=17/48.4173/9.7848", "slug": "red-in-the-blue-blaubeuren", "thumb": "../images/photography/daniel-selmeci-red-in-the-blue-blaubeuren-900.webp", "note": ""}, {"title": "Yew over Blue Water", "src": "../images/photography/daniel-selmeci-yew-over-blue-water-blaubeuren-large.webp", "alt": "Yew branches reaching over the deep cyan water of the Blautopf, which fades into soft blur", "story": "Yew branches leaning out over the spring, with the water turned into a soft field of cyan.", "place": "Blautopf · Blaubeuren, Germany", "date": "August 2022", "settings": "Nikon D780 · Sigma 150–600mm · 290mm · f/5.6 · 1/250s · ISO 1000", "coords": "48.4173° N, 9.7848° E", "map": "https://www.openstreetmap.org/?mlat=48.4173&mlon=9.7848#map=17/48.4173/9.7848", "slug": "yew-over-blue-water-blaubeuren", "thumb": "../images/photography/daniel-selmeci-yew-over-blue-water-blaubeuren-900.webp", "note": ""}, {"title": "Blue Hour, Salesforce Tower", "src": "../images/photography/daniel-selmeci-blue-hour-salesforce-tower-san-francisco-large.webp", "alt": "Salesforce Tower in San Francisco at blue hour, with blue-lit floors and warm office windows, next to a dark neighbouring tower", "story": "Salesforce Tower at blue hour: the blue-lit floors match the sky, while a few warm office windows are still on.", "place": "Salesforce Tower, Mission Street · San Francisco, United States", "date": "September 2023", "settings": "Nikon D780 · Sigma 150–600mm · 150mm · f/5 · 1/200s · ISO 25600", "coords": "37.7897° N, 122.3972° W", "map": "https://www.openstreetmap.org/?mlat=37.7897&mlon=-122.3972#map=17/37.7897/-122.3972", "slug": "blue-hour-salesforce-tower-san-francisco", "thumb": "../images/photography/daniel-selmeci-blue-hour-salesforce-tower-san-francisco-800.webp", "note": ""}];
    var box = document.getElementById('gBox'), i = 0;
    if (!box || typeof box.showModal !== 'function') return;
    function $(id) { return document.getElementById(id); }
    var root = document.documentElement, lastFocus = null, tx = null;
    function show(n) {
        i = (n + photos.length) % photos.length;
        var p = photos[i], img = $('gImg');
        img.removeAttribute('width'); img.removeAttribute('height');
        img.src = p.thumb; img.alt = p.alt;
        var full = new Image(); full.onload = function () { if (photos[i] === p) img.src = p.src; }; full.src = p.src;
        [i - 1, i + 1].forEach(function (k) { var q = photos[(k + photos.length) % photos.length]; (new Image()).src = q.src; });
        $('gCount').textContent = (i + 1) + ' / ' + photos.length;
        $('gTitle').textContent = p.title; $('gStory').textContent = p.story;
        $('gPlace').textContent = p.place; $('gDate').textContent = p.date; $('gSet').textContent = p.settings;
        $('gNote').textContent = p.note; $('gNoteRow').hidden = !p.note;
        var m = $('gMap'); m.href = p.map; m.textContent = p.coords + ' · open map';
        try { history.replaceState(null, '', '#' + p.slug); } catch (e) {}
    }
    function open(n) {
        lastFocus = document.activeElement; show(n);
        root.style.overflow = 'hidden';
        box.showModal(); $('gClose').focus();
    }
    document.querySelectorAll('.g-open').forEach(function (b) {
        b.addEventListener('click', function () { open(+b.dataset.index); });
    });
    $('gPrev').addEventListener('click', function () { show(i - 1); });
    $('gNext').addEventListener('click', function () { show(i + 1); });
    $('gClose').addEventListener('click', function () { box.close(); });
    $('gStage').addEventListener('click', function (e) { if (e.target.id === 'gStage') box.close(); });
    $('gStage').addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    $('gStage').addEventListener('touchend', function (e) {
        if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
        if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
    });
    box.addEventListener('close', function () {
        root.style.overflow = '';
        try { history.replaceState(null, '', location.pathname); } catch (e) {}
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    document.addEventListener('keydown', function (e) {
        if (!box.open) return;
        if (e.key === 'ArrowRight') show(i + 1);
        if (e.key === 'ArrowLeft') show(i - 1);
    });
    var h = location.hash.slice(1);
    photos.forEach(function (p, n) { if (p.slug === h) open(n); });
})();
