(function () {
  'use strict';
  var T = window.Traversee;

  T.addTranslations({
    fr: {
      'site.skip': 'Aller au contenu',
      'site.brand': 'Musée du Futur',
      'site.nav': 'Navigation principale',
      'site.nav.rooms': 'Collections',
      'site.nav.crossing.info': 'En traversée',
      'site.nav.guestbook': 'Livre d’or',
      'site.nav.crossing': 'Mode Traversée',
      'site.hero.eyebrow': 'La Nuit de l’Info · 20ᵉ édition',
      'site.hero.title': 'Le musée des réussites de l’Humanité',
      'site.hero.lead':
        'Quarante ans d’inventions, de découvertes et d’aventures humaines, de 2006 à 2046. Une visite ouverte à toutes et à tous, même au fond du Tunnel sous la Manche.',
      'site.hero.cta': 'Commencer la visite',
      'site.hero.games': 'Jeux en famille',
      'site.stat.years': 'ans d’innovations',
      'site.stat.works': 'œuvres exposées',
      'site.stat.rooms': 'salles thématiques',
      'site.stat.offline': 'disponible hors ligne',
      'site.source.cache': 'Hors connexion : vous visitez la version enregistrée le {d}.',
      'site.source.error': 'Les collections ne sont pas encore enregistrées sur cet appareil. Connectez-vous une fois pour les garder.',
      'site.rooms.kicker': 'Collections permanentes',
      'site.rooms.title': 'Les salles du musée',
      'site.rooms.filter': 'Filtrer par salle',
      'site.rooms.all': 'Toutes les salles',
      'site.rooms.favs': 'Mes favoris',
      'site.rooms.empty': 'Aucune exposition ne correspond à votre recherche.',
      'site.rooms.count': '{n} œuvre(s) affichée(s)',
      'site.search.label': 'Rechercher une exposition',
      'site.search.ph': 'Rechercher : fusée, ADN, train…',
      'site.future': 'Souvenir du futur',
      'site.fav.add': 'Ajouter « {t} » aux favoris',
      'site.fav.remove': 'Retirer « {t} » des favoris',
      'site.cross.kicker': 'Getlink · Eurotunnel',
      'site.cross.title': 'Une visite qui continue sous la Manche',
      'site.cross.lead': 'À bord de LeShuttle, le réseau disparaît pendant environ 35 minutes. Le musée, lui, reste ouvert.',
      'site.cross.f1.t': 'Sans réseau',
      'site.cross.f1.d': 'Les collections sont enregistrées sur votre appareil. Vos messages partent à l’arrivée.',
      'site.cross.f2.t': 'Bilingue automatique',
      'site.cross.f2.d': 'Le site passe en anglais au contrôle britannique et revient au français côté France.',
      'site.cross.f3.t': 'Pause en famille',
      'site.cross.f3.d': 'Quiz, mémoire, défi bilingue et chasse aux valises pour passer le temps.',
      'site.cross.cta': 'Essayer le mode Traversée',
      'site.cross.img': 'Coupe du Tunnel sous la Manche entre Coquelles et Folkestone',
      'site.cross.caption': 'Le Tunnel sous la Manche : environ 50 km entre Coquelles et Folkestone, dont près de 38 km sous la mer.',
      'site.gb.kicker': 'Vos impressions',
      'site.gb.title': 'Livre d’or',
      'site.gb.lead':
        'Laissez un message aux visiteurs du futur. Sans réseau, il est gardé sur votre appareil et envoyé automatiquement à l’arrivée.',
      'site.gb.name': 'Votre prénom',
      'site.gb.message': 'Votre message',
      'site.gb.send': 'Publier le message',
      'site.gb.required': 'Merci d’indiquer votre prénom et un message.',
      'site.gb.sent': 'Message publié, merci !',
      'site.gb.pending': 'En attente du réseau',
      'site.gb.label': 'Message de {n} (livre d’or)',
      'site.gb.empty': 'Soyez la première personne à signer le livre d’or.',
      'site.gb.offline': 'Les messages des autres visiteurs s’afficheront au retour du réseau.',
      'site.footer': 'Nuit de l’Info 2026 · Défi Getlink - Eurotunnel « Mission sous la Manche »',
      'site.credits': 'Icônes Lucide · Polices Inter et Fraunces (SIL OFL)',
    },
    en: {
      'site.skip': 'Skip to content',
      'site.brand': 'Museum of the Future',
      'site.nav': 'Main navigation',
      'site.nav.rooms': 'Collections',
      'site.nav.crossing.info': 'On the crossing',
      'site.nav.guestbook': 'Guestbook',
      'site.nav.crossing': 'Crossing mode',
      'site.hero.eyebrow': 'La Nuit de l’Info · 20th edition',
      'site.hero.title': 'The museum of humanity’s achievements',
      'site.hero.lead':
        'Forty years of inventions, discoveries and human adventures, from 2006 to 2046. A visit open to everyone, even deep inside the Channel Tunnel.',
      'site.hero.cta': 'Start the tour',
      'site.hero.games': 'Family games',
      'site.stat.years': 'years of innovation',
      'site.stat.works': 'works on display',
      'site.stat.rooms': 'themed rooms',
      'site.stat.offline': 'available offline',
      'site.source.cache': 'Offline: you are visiting the version saved on {d}.',
      'site.source.error': 'The collections are not saved on this device yet. Go online once to keep them.',
      'site.rooms.kicker': 'Permanent collections',
      'site.rooms.title': 'The museum rooms',
      'site.rooms.filter': 'Filter by room',
      'site.rooms.all': 'All rooms',
      'site.rooms.favs': 'My favourites',
      'site.rooms.empty': 'No exhibit matches your search.',
      'site.rooms.count': '{n} work(s) shown',
      'site.search.label': 'Search an exhibit',
      'site.search.ph': 'Search: rocket, DNA, train…',
      'site.future': 'Memory of the future',
      'site.fav.add': 'Add “{t}” to favourites',
      'site.fav.remove': 'Remove “{t}” from favourites',
      'site.cross.kicker': 'Getlink · Eurotunnel',
      'site.cross.title': 'A visit that carries on under the Channel',
      'site.cross.lead': 'On board LeShuttle, the network vanishes for about 35 minutes. The museum stays open.',
      'site.cross.f1.t': 'No network needed',
      'site.cross.f1.d': 'The collections are saved on your device. Your messages are sent when you arrive.',
      'site.cross.f2.t': 'Automatically bilingual',
      'site.cross.f2.d': 'The site switches to English at British border control and back to French on the French side.',
      'site.cross.f3.t': 'Family break',
      'site.cross.f3.d': 'Quiz, memory, bilingual challenge and a suitcase hunt to pass the time.',
      'site.cross.cta': 'Try Crossing mode',
      'site.cross.img': 'Cross-section of the Channel Tunnel between Coquelles and Folkestone',
      'site.cross.caption': 'The Channel Tunnel: about 50 km between Coquelles and Folkestone, nearly 38 km of it under the sea.',
      'site.gb.kicker': 'Your impressions',
      'site.gb.title': 'Guestbook',
      'site.gb.lead':
        'Leave a message for the visitors of the future. Without a network, it is kept on your device and sent automatically when you arrive.',
      'site.gb.name': 'Your first name',
      'site.gb.message': 'Your message',
      'site.gb.send': 'Post message',
      'site.gb.required': 'Please enter your first name and a message.',
      'site.gb.sent': 'Message posted, thank you!',
      'site.gb.pending': 'Waiting for network',
      'site.gb.label': 'Message from {n} (guestbook)',
      'site.gb.empty': 'Be the first to sign the guestbook.',
      'site.gb.offline': 'Other visitors’ messages will appear when the network is back.',
      'site.footer': 'Nuit de l’Info 2026 · Getlink - Eurotunnel challenge “Mission under the Channel”',
      'site.credits': 'Lucide icons · Inter and Fraunces typefaces (SIL OFL)',
    },
  });

  T.init({
    pingUrl: 'api/ping',
    serviceWorker: 'sw.js',
    prefetch: ['data/expositions.json', 'api/guestbook'],
    treasureSelector: '.exhibit-body, .section h2, .features li',
  });

  var $ = function (s) {
    return document.querySelector(s);
  };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function I(name) {
    return T.icon(name, 'ic');
  }

  function hydrateIcons(root) {
    (root || document).querySelectorAll('i[data-icon]').forEach(function (el) {
      var tmp = document.createElement('span');
      tmp.innerHTML = I(el.getAttribute('data-icon'));
      if (tmp.firstChild) el.replaceWith(tmp.firstChild);
    });
  }
  function renderLangSwitch() {
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === T.getLang()));
    });
  }
  function L(o) {
    return o ? o[T.getLang()] || o.fr : '';
  }
  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '');
  }
  function fmtDate(ts) {
    try {
      return new Date(ts).toLocaleString(T.getLang() === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  }


  var data = null;
  var source = null;
  var filter = 'all';
  var query = '';
  var favs = (function () {
    try {
      return JSON.parse(localStorage.getItem('musee-favs') || '[]');
    } catch (e) {
      return [];
    }
  })();

  function saveFavs() {
    try {
      localStorage.setItem('musee-favs', JSON.stringify(favs));
    } catch (e) {}
  }

  function loadExhibits() {
    return T.getJSON('data/expositions.json')
      .then(function (res) {
        data = res.data;
        source = res;
        render();
      })
      .catch(function () {
        source = { source: 'error' };
        renderSource();
      });
  }

  function renderSource() {
    var el = $('#data-source');
    if (!source || source.source === 'network') {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    el.innerHTML = I(source.source === 'cache' ? 'cloud-off' : 'triangle-alert') + '<span>' + esc(source.source === 'cache' ? T.t('site.source.cache', { d: source.savedAt ? fmtDate(source.savedAt) : '—' }) : T.t('site.source.error')) + '</span>';
  }

  function renderFilters() {
    if (!data) return;
    var btns = [{ id: 'all', icon: 'landmark', label: T.t('site.rooms.all') }]
      .concat(
        data.rooms.map(function (r) {
          return { id: r.id, icon: r.icon, label: L(r) };
        })
      )
      .concat([{ id: 'favs', icon: 'star', label: T.t('site.rooms.favs') }]);
    $('#filters').innerHTML = btns
      .map(function (b) {
        return '<button type="button" class="filter" data-filter="' + b.id + '" aria-pressed="' + (filter === b.id) + '">' + I(b.icon) + esc(b.label) + '</button>';
      })
      .join('');
  }

  function renderExhibits() {
    if (!data) return;
    var rooms = {};
    data.rooms.forEach(function (r) {
      rooms[r.id] = r;
    });
    var q = norm(query);
    var list = data.exhibits
      .filter(function (x) {
        if (filter === 'favs') return favs.indexOf(x.id) !== -1;
        return filter === 'all' || x.room === filter;
      })
      .filter(function (x) {
        if (!q) return true;
        return norm(x.title.fr + ' ' + x.title.en + ' ' + x.text.fr + ' ' + x.text.en + ' ' + x.year).indexOf(q) !== -1;
      })
      .sort(function (a, b) {
        return a.year - b.year;
      });

    $('#exhibits').innerHTML = list
      .map(function (x) {
        var fav = favs.indexOf(x.id) !== -1;
        var title = L(x.title);
        var room = rooms[x.room];
        return (
          '<li class="exhibit' + (x.future ? ' is-future' : '') + '">' +
          '<div class="exhibit-media">' +
          '<img src="' + esc(x.photo || x.image) + '" alt="" loading="lazy" width="800" height="450">' +
          '<span class="exhibit-year">' + x.year + '</span>' +
          '<button type="button" class="fav" data-fav="' + x.id + '" aria-pressed="' + fav + '" aria-label="' + esc(T.t(fav ? 'site.fav.remove' : 'site.fav.add', { t: title })) + '">' + I('star') + '</button>' +
          (x.photo && x.credit ? '<span class="credit">' + esc(x.credit) + '</span>' : '') +
          '</div>' +
          '<div class="exhibit-body">' +
          '<h3>' + esc(title) + '</h3>' +
          '<p>' + esc(L(x.text)) + '</p>' +
          '<div class="tags">' +
          (room ? '<span class="tag">' + I(room.icon) + esc(L(room)) + '</span>' : '') +
          (x.future ? '<span class="tag tag-future">' + I('sparkles') + esc(T.t('site.future')) + '</span>' : '') +
          '</div></div></li>'
        );
      })
      .join('');
    $('#empty').hidden = list.length > 0;
    $('#count').textContent = T.t('site.rooms.count', { n: list.length });
    $('#stat-works').textContent = data.exhibits.length;
  }

  function render() {
    renderLangSwitch();
    renderSource();
    renderFilters();
    renderExhibits();
  }

  var gbMessages = [];
  var gbFromCache = false;

  function loadGuestbook() {
    return T.getJSON('api/guestbook')
      .then(function (res) {
        gbMessages = Array.isArray(res.data) ? res.data : [];
        gbFromCache = res.source === 'cache';
        renderGuestbook();
      })
      .catch(function () {
        gbFromCache = true;
        renderGuestbook();
      });
  }

  function renderGuestbook() {
    var pending = T.queue
      .list()
      .filter(function (q) {
        return /api\/guestbook$/.test(q.url) && q.body;
      })
      .map(function (q) {
        return { name: q.body.name, message: q.body.message, at: q.at, pending: true };
      })
      .reverse();
    var all = pending.concat(gbMessages);
    var html = all
      .map(function (m) {
        var initial = String(m.name || '?').trim().charAt(0).toUpperCase();
        return (
          '<li class="' + (m.pending ? 'is-pending' : '') + '">' +
          '<span class="avatar" style="background:' + avatarColor(m.name) + '" aria-hidden="true">' + esc(initial) + '</span>' +
          '<div class="gb-content"><div class="gb-meta"><strong>' + esc(m.name) + '</strong><span>' +
          (m.pending ? '<span class="pending-tag">' + I('hourglass') + esc(T.t('site.gb.pending')) + '</span>' : esc(fmtDate(m.at))) +
          '</span></div>' +
          '<p>' + esc(m.message) + '</p></div></li>'
        );
      })
      .join('');
    if (!all.length) html = '<li>' + esc(T.t(gbFromCache ? 'site.gb.offline' : 'site.gb.empty')) + '</li>';
    $('#gb-list').innerHTML = html;
  }

  var AVATAR_COLORS = ['#0a4da2', '#d50032', '#0e7c74', '#6b3fd6', '#c26a00', '#1f7a3d'];
  function avatarColor(name) {
    var h = 0;
    String(name || '').split('').forEach(function (c) {
      h = (h * 31 + c.charCodeAt(0)) >>> 0;
    });
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  function onSubmit(e) {
    e.preventDefault();
    var form = e.target;
    var name = form.name.value.trim();
    var message = form.message.value.trim();
    var err = $('#gb-error');
    if (!name || !message) {
      err.textContent = T.t('site.gb.required');
      err.hidden = false;
      (name ? form.message : form.name).focus();
      return;
    }
    err.hidden = true;
    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    T.send({
      url: 'api/guestbook',
      method: 'POST',
      body: { name: name, message: message, clientId: uid(), writtenAt: Date.now() },
      label: T.t('site.gb.label', { n: name }),
    })
      .then(function (res) {
        form.reset();
        if (res.status === 'sent') {
          T.toast({ icon: 'pen-line', title: T.t('site.gb.sent'), tone: 'online', duration: 3500 });
          return loadGuestbook();
        }
        renderGuestbook();
      })
      .finally(function () {
        btn.disabled = false;
      });
  }

  function bind() {
    $('#filters').addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) return;
      filter = b.getAttribute('data-filter');
      renderFilters();
      renderExhibits();
    });
    $('#search').addEventListener('input', function (e) {
      query = e.target.value;
      renderExhibits();
    });
    $('#exhibits').addEventListener('click', function (e) {
      var b = e.target.closest('[data-fav]');
      if (!b) return;
      var id = b.getAttribute('data-fav');
      var i = favs.indexOf(id);
      if (i === -1) favs.push(id);
      else favs.splice(i, 1);
      saveFavs();
      renderExhibits();
      var again = document.querySelector('[data-fav="' + id + '"]');
      if (again) again.focus();
    });
    $('#gb-form').addEventListener('submit', onSubmit);
    $('#btn-crossing').addEventListener('click', function () {
      T.openPanel();
    });
    $('#btn-crossing-2').addEventListener('click', function () {
      T.openPanel();
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        T.setLang(b.getAttribute('data-lang'));
      });
    });
    $('#btn-games').addEventListener('click', function () {
      T.openActivities();
    });

    T.on('lang', function () {
      render();
      renderGuestbook();
    });
    T.on('queue', renderGuestbook);
    T.on('sync', loadGuestbook);
    T.on('network', function (d) {

      if (d.previous === 'offline' && d.status !== 'offline') {
        loadExhibits();
        loadGuestbook();
      }
    });
  }

  function start() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', loadGuestbook);
    }
    hydrateIcons();
    renderLangSwitch();
    bind();
    loadExhibits();
    loadGuestbook();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
