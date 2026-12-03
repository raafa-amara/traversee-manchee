# Mission sous la Manche — mode « Traversée »

**Nuit de l'Info 2026 · Défi Getlink - Eurotunnel** (thème : *Résilience et expérience utilisateur*)

Le site reste utilisable pendant les ~35 minutes de traversée en LeShuttle, même quand le réseau est coupé ou très lent, et il réagit aux étapes du voyage :

| Événement | Ce qui se passe |
|---|---|
| Remous sous la Manche | l'écran tremble (et le téléphone vibre si possible) |
| Passage dans le tunnel | passage en mode sombre et coupure du réseau |
| Contrôle britannique | toute l'interface passe en anglais |
| Retour côté français | retour au français |
| Pause en famille | proposition de 4 jeux hors connexion |

## Démo en ligne

**https://ghaida-rais.github.io/traversee-manche/**

Ouvrez le lien une première fois avec du réseau. Ensuite, le site fonctionne même en mode Avion. Pour lancer la démo : bouton **Mode Traversée** en haut, durée **Démo (3 min 30)**, puis **Démarrer**.

## Captures d'écran

| Accueil | Dans le tunnel, hors connexion |
|---|---|
| ![Page d'accueil du musée](docs/captures/accueil.jpg) | ![Mode sombre et barre de traversée hors connexion](docs/captures/tunnel-hors-ligne.jpg) |

| Collections | Pause en famille |
|---|---|
| ![Collections du musée](docs/captures/collections.jpg) | ![Quiz bilingue hors connexion](docs/captures/quiz.jpg) |

| Section Traversée | Sur téléphone, côté britannique |
|---|---|
| ![Présentation du mode Traversée](docs/captures/section-traversee.jpg) | ![Version mobile en anglais](docs/captures/mobile.jpg) |

---

## 1. Installation et lancement (2 minutes)

**Seul prérequis : Node.js 18 ou plus récent** (https://nodejs.org, version « LTS »).
Vérifiez avec `node -v`.

```bash
cd traversee-manche
npm start
```

Ouvrez **http://localhost:3000**. C'est tout : **il n'y a aucune dépendance à installer** (`npm install` n'est pas nécessaire).

Autres commandes :

```bash
npm run slow
PORT=8080 npm start
```

- `npm run slow` : l'API répond en 2,5 s, ce qui montre la détection « connexion faible ».
- `PORT=8080 npm start` : change le port. Sous Windows PowerShell : `$env:PORT=8080; npm start`.

> Ouvrez toujours le site via `http://localhost:…` et pas en double-cliquant sur `index.html` : le service worker (qui rend le site disponible hors ligne) ne fonctionne qu'en `localhost` ou en `https`.

---

## 2. Démo pour le jury (5 minutes)

1. Ouvrez le site, cliquez sur **Mode Traversée** (en haut), choisissez le sens et la durée **Démo (3 min 30)**, puis **Démarrer**.
2. La barre en bas montre le train qui avance de la France vers l'Angleterre, l'état du réseau (vert / orange / rouge) et le temps restant.
3. Les événements arrivent tout seuls : embarquement, tunnel (sombre + hors ligne), remous, pause en famille, contrôle britannique (anglais), sortie du tunnel, arrivée.
4. **Pendant le tunnel**, écrivez un message dans le **Livre d'or** : il est gardé sur l'appareil (« En attente du réseau ») puis envoyé automatiquement à l'arrivée.
5. **Vraie coupure** : DevTools (F12), onglet *Network*, *Offline*, puis rechargez la page (F5). Le musée s'affiche quand même, avec le message « Hors connexion : vous visitez la version enregistrée… ».
6. Rechargez la page en pleine traversée : le voyage **reprend là où il en était** (langue, thème, progression).
7. Le panneau de réglages permet aussi de **déclencher chaque événement à la main** .

---

## 3. Ce que contient le projet

```
traversee-manche/
├── server.js                  Serveur Node sans dépendance (fichiers + API)
├── package.json
├── storage/                   Messages du livre d'or (créé automatiquement)
└── public/
    ├── index.html             Site de démo « Musée du Futur »
    ├── sw.js                  Service worker : cache du site pour le hors ligne
    ├── manifest.webmanifest   Site installable (PWA)
    ├── css/musee.css          Styles du site de démo
    ├── js/musee.js            Code du site de démo (exemple d'intégration)
    ├── data/expositions.json  Contenu du musée (FR + EN)
    ├── images/                Illustrations (héros, coupe du Tunnel, 19 couvertures)
    │   └── photos/            Emplacement pour vos vraies photos (voir section 7)
    ├── fonts/                 Polices Inter et Fraunces (embarquées, hors ligne)
    └── traversee/             LE MODULE À INTÉGRER
        ├── traversee.js       Cœur : réseau, événements, langue, thème, file d'attente, interface, icônes
        ├── traversee.css      Styles (tous préfixés .tsm-, aucun conflit)
        └── activities.js      Jeux : quiz, défi bilingue, mémoire, chasse aux valises
```

API du serveur : `GET /api/ping` (mesure du réseau), `GET /api/guestbook`, `POST /api/guestbook`.

---

## 4. Intégration au site principal (à faire avec la personne qui fait le site)

Le dossier `public/traversee/` est **autonome**. Il marche avec un site HTML simple, React, Vue, etc.

### Étape 1 — Copier les fichiers

Copier `public/traversee/` dans le site principal, et `public/sw.js` à la racine du site.

### Étape 2 — Ajouter 4 lignes dans le HTML

```html
<head>
  <link rel="stylesheet" href="traversee/traversee.css">
</head>
<body>
  …
  <script src="traversee/traversee.js" defer></script>
  <script src="traversee/activities.js" defer></script>
  <script defer>
    document.addEventListener('DOMContentLoaded', function () {
      Traversee.init({
        pingUrl: 'api/ping',
        serviceWorker: 'sw.js',
        prefetch: ['data/expositions.json'],
        treasureSelector: 'main article, main section h2',
        darkStrategy: 'class'
      });
    });
  </script>
</body>
```

Les options de `Traversee.init` :

- `pingUrl` : adresse utilisée pour mesurer le réseau. Mettre `null` si le site n'a pas de serveur.
- `serviceWorker` : chemin du fichier `sw.js`.
- `prefetch` : liste des données à garder pour le hors ligne.
- `treasureSelector` : éléments de la page où cacher les valises de la chasse au trésor.
- `darkStrategy` : `'class'` si le site gère son mode sombre, ou `'filter'` si le site n'a pas de mode sombre.

Un bouton flottant **Traversée** apparaît en bas à droite. Rien d'autre n'est obligatoire.

### Étape 3 — Mettre à jour `sw.js`

Dans `sw.js`, remplir la liste `PRECACHE` avec les fichiers du site principal (HTML, CSS, JS, images, JSON) et changer `VERSION` à chaque mise en ligne.

### Étape 4 — Langue FR / EN du site principal

Ajouter `data-i18n="cle"` sur les textes, puis donner les traductions :

```html
<h1 data-i18n="titre">Le musée des réussites</h1>
<input data-i18n-attr="placeholder:recherche">
```
```js
Traversee.addTranslations({
  fr: { titre: 'Le musée des réussites', recherche: 'Rechercher…' },
  en: { titre: 'The museum of achievements', recherche: 'Search…' }
});
```

Pour du contenu généré en JavaScript (React, Vue…), écouter le changement de langue et afficher de nouveau le contenu dans la langue reçue :

```js
Traversee.on('lang', ({ lang }) => {
  afficherContenu(lang);
});
```

### Étape 5 — Mode sombre du site principal

Deux possibilités :
- **Propre (recommandé)** : mettre les couleurs du site dans des variables CSS et les redéfinir :
  ```css
  :root { --bg: #fff; --text: #111; }
  html[data-tsm-theme="dark"] { --bg: #0b111a; --text: #e8eef6; }
  ```
- **Rapide** : `Traversee.init({ darkStrategy: 'filter' })` inverse automatiquement les couleurs du site (les images restent normales).

### Étape 6 — Garder les fonctionnalités essentielles hors ligne

Lire des données : le module essaie le réseau d'abord, sinon il utilise la copie enregistrée. `source` vaut `'cache'` quand c'est la copie enregistrée, ce qui permet d'afficher « version enregistrée ».

```js
const { data, source } = await Traversee.getJSON('data/expositions.json');
```

Envoyer quelque chose (formulaire, vote, commentaire…) :

```js
const res = await Traversee.send({ url: 'api/vote', method: 'POST', body: { id: 3 }, label: 'Vote pour l’exposition 3' });
```

- `res.status === 'sent'` : l'envoi est fait.
- `res.status === 'queued'` : l'envoi est gardé sur l'appareil et partira automatiquement au retour du réseau.

---

## 5. Référence rapide de l'API `window.Traversee`

| Fonction | Rôle |
|---|---|
| `init(options)` | démarre le module |
| `trigger('shake' \| 'tunnel' \| 'exit' \| 'uk' \| 'fr' \| 'family' \| 'offline' \| 'degraded' \| 'online')` | déclenche un événement |
| `trip.start('fr-uk' \| 'uk-fr', 'demo' \| 'fast' \| 'real')`, `trip.stop()` | démarre / arrête une traversée |
| `network()` | `'online'`, `'degraded'` ou `'offline'` |
| `getJSON(url)` / `send({...})` / `fetch(url)` | données et envois résistants à la coupure |
| `queue.list()` / `queue.flush()` | file d'attente des envois |
| `setLang('fr'\|'en')`, `getLang()`, `addTranslations()`, `t(cle)` | langues |
| `setTheme('light'\|'dark')`, `shake()` | effets |
| `openPanel()`, `openActivities()`, `toast({icon,title,text})` | interface |
| `icon('wifi-off')`, `flag('fr' \| 'gb')` | renvoie le SVG d'une icône Lucide ou d'un drapeau (utilisable dans le site principal) |
| `on('lang' \| 'theme' \| 'network' \| 'event' \| 'trip' \| 'queue' \| 'sync', fn)` | écouter les changements |

Les mêmes événements sont aussi émis sur `window` (`traversee:lang`, `traversee:network`…).

---

## 6. Points forts pour les critères d'évaluation

- **Mode hors connexion réel** : service worker (réseau d'abord avec délai max, copie locale sinon) + copie des données dans le navigateur + file d'attente des envois avec synchronisation automatique et sans doublon (`clientId`).
- **Connexion dégradée détectée** : mesure du temps de réponse de `/api/ping` (au-delà de 1,5 s, la connexion est considérée comme faible).
- **Messages clairs** : une icône, un titre court, une phrase ; couleurs vert / orange / rouge ; annonces lues par les lecteurs d'écran.
- **Reprise après rechargement** : la traversée, la langue et la file d'attente survivent à un rechargement ou à une fermeture de l'onglet.
- **Interface soignée** : vraies icônes vectorielles, polices embarquées, illustrations dédiées, mode sombre complet.
- **Familles et bilingue** : quiz de 12 questions vérifiées (8 tirées au hasard), défi de traduction qui s'inverse selon la langue, mémoire des inventions, chasse aux valises cachées dans le site lui-même. Records gardés sur l'appareil.
- **Accessibilité** : navigation au clavier, focus visible, `prefers-reduced-motion` respecté (pas de tremblement, simple cadre coloré), mobile pris en charge.

## 7. Icônes, images et vraies photos

- **Icônes** : [Lucide](https://lucide.dev) (licence ISC), intégrées directement dans `traversee.js` pour fonctionner sans réseau. Dans le site principal : `element.innerHTML = Traversee.icon('rocket')`. Pour ajouter une icône, copier son contenu depuis lucide.dev dans l'objet `ICONS` en haut de `traversee.js`.
- **Polices** : Inter (texte) et Fraunces (titres), licence SIL OFL, dans `public/fonts/`.
- **Illustrations** : l'image du héros, la coupe du Tunnel et les 19 couvertures (`public/images/`) sont des illustrations vectorielles faites pour ce projet. Elles sont légères (quelques Ko) et fonctionnent hors ligne.

**Mettre de vraies photos** (sans toucher au code) :

1. Télécharger une photo libre de droits et la mettre dans `public/images/photos/` (ex. `webb.jpg`, format paysage 16:9, 1200 px de large suffit).
2. Dans `public/data/expositions.json`, sur l'exposition concernée, remplir :
   ```json
   "photo": "images/photos/webb.jpg",
   "credit": "NASA"
   ```
3. Ajouter `'images/photos/webb.jpg'` dans la liste `PRECACHE` de `public/sw.js` et changer `VERSION`.

Sources libres conseillées : **images.nasa.gov** (domaine public : JWST, Philae, DART, fusées), **esa.int/ESA_Multimedia** (crédit ESA obligatoire), **Wikimedia Commons** (vérifier la licence de chaque photo et indiquer l'auteur dans `credit`), **unsplash.com** (libre, crédit apprécié). N'utilisez pas d'images trouvées au hasard sur Google : elles sont généralement protégées.

## 8. Dépannage

- **Le site ne marche pas hors ligne** : il faut l'avoir ouvert **une fois en ligne** avant (c'est là qu'il s'enregistre). Vérifiez le message de confirmation dans le panneau.
- **Mes modifications n'apparaissent pas** : changez `VERSION` dans `sw.js`, ou DevTools, *Application*, *Service workers*, *Update on reload*.
- **Port 3000 déjà pris** : `PORT=3001 npm start`.
- **Test sur téléphone via l'IP du PC** (`http://192.168.x.x:3000`) : tout marche sauf le service worker (exige `https` ou `localhost`) ; les données restent quand même gardées dans le navigateur.

## 9. Mettre le projet en ligne sur GitHub Pages

Le dépôt contient déjà tout le nécessaire : à chaque envoi sur la branche `main`, GitHub publie automatiquement le dossier `public/` (fichier `.github/workflows/pages.yml`).

1. Sur https://github.com, cliquez sur **New repository**, nommez-le `traversee-manche`, choisissez **Public** et ne cochez rien d'autre.
2. Dans un terminal ouvert dans le dossier du projet :
   ```bash
   git init
   git add .
   git commit -m "Mode Traversée sous la Manche"
   git branch -M main
   git remote add origin https://github.com/ghaida-rais/traversee-manche.git
   git push -u origin main
   ```
3. Sur la page du dépôt : **Settings**, **Pages**, puis dans **Source** choisissez **GitHub Actions**.
4. Ouvrez l'onglet **Actions** et attendez la coche verte (environ 1 minute).
5. Le site est en ligne sur **https://ghaida-rais.github.io/traversee-manche/**. Remplacez `VOTRE-PSEUDO` par votre nom d'utilisateur GitHub, ici et dans la section « Démo en ligne » en haut de ce fichier.

**Différence entre GitHub Pages et `npm start`** : GitHub Pages n'héberge que des fichiers, sans serveur Node. Le service worker joue alors le rôle du serveur : le livre d'or est enregistré sur chaque appareil au lieu d'être partagé entre les visiteurs. Tout le reste est identique : hors connexion, file d'attente des envois, événements, jeux et traductions.
