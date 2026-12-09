# Weekend des Nouveaux : guide d'installation pas à pas

Ce dossier contient un site d'une seule page (HTML, CSS, JavaScript, rien à installer) à publier gratuitement avec **GitHub Pages**. Les réponses des formulaires arrivent dans un **Google Sheet**.

Temps estimé : 30 minutes. Il faut un compte GitHub et un compte Google.

## Ce que fait le site

- Une page avec l'affiche, le compte à rebours, les vidéos d'invitation, le programme du samedi (avec les prestations), les infos pratiques et une FAQ.
- **Invitation à partager** : bouton « Inviter un ami » dans le haut de page, bouton flottant qui suit le visiteur, section dédiée (WhatsApp, copier le lien, partager ou télécharger l'affiche) et invitation à transférer après chaque formulaire envoyé.
- **Deux formulaires séparés** :
  - **Nouveau** : nom, prénom, nationalité, formation, WhatsApp, attentes, présence samedi, présence au culte dimanche, souhait de recevoir un cadeau.
  - **Ancien de l'EEAMK** : nom, prénom, nationalité, ancien depuis (plus d'1 an, 2 ans, 3 ans, 5 ans, 10 ans), WhatsApp, nouveau connu (facultatif), présence samedi, présence au culte dimanche, demande de subvention de l'Église (oui ou non).
- **Google Sheet** : un onglet `Nouveaux`, un onglet `Anciens`, un onglet `Binômes` pour former les paires, et un `Tableau de bord` avec les totaux.

## Contenu du dossier

```
index.html                  la page
css/style.css               le design
js/config.js                À MODIFIER : date, adresse, contacts, lien du Google Sheet, référents, message de partage
js/main.js                  compte à rebours, formulaires, partage, agenda
assets/img/                 affiche, logo, photos (ajoutez concours.jpg et jeunesse.jpg ici)
assets/video/               les 2 vidéos d'invitation
favicon.png  .nojekyll  README.md
```

Fichiers à part (pour Google Drive) :

```
Code.gs                             le script Google
reponses-weekend-nouveaux.xlsx      le Google Sheet prêt à importer
```

---

## Étape 1 : créer le Google Sheet

1. Ouvrez [drive.google.com](https://drive.google.com), **Nouveau > Importer un fichier**, choisissez `reponses-weekend-nouveaux.xlsx`.
2. Ouvrez le fichier importé, puis **Fichier > Enregistrer en tant que feuille de calcul Google**.
3. Vous obtenez un Google Sheet avec 4 onglets : `Nouveaux`, `Anciens`, `Binômes`, `Tableau de bord`. Nommez-le par exemple « Inscriptions Weekend des Nouveaux ».

> Si vous aviez déjà créé la version précédente (onglet `Réponses`), vous pouvez la supprimer : le nouveau script écrit dans `Nouveaux` et `Anciens`.

## Étape 2 : ajouter le script

1. Dans le Google Sheet : **Extensions > Apps Script**.
2. Supprimez le code présent, collez tout le contenu de `Code.gs`.
3. (Facultatif) Pour recevoir un e-mail à chaque inscription, remplissez `EMAIL_ALERTE` en haut du script.
4. Cliquez sur l'icône disquette pour enregistrer.
5. Dans la liste de fonctions en haut, choisissez **installer** puis **Exécuter**. Google demande des autorisations : *Examiner les autorisations*, votre compte, *Paramètres avancés*, *Accéder à ... (non sécurisé)*, *Autoriser*. C'est normal, c'est votre propre script.

## Étape 3 : publier le script et récupérer son lien

1. **Déployer > Nouveau déploiement**.
2. Roue dentée à côté de « Sélectionner le type » : **Application Web**.
3. Réglages :
   - **Exécuter en tant que** : Moi
   - **Qui a accès** : **Tout le monde**
4. **Déployer**, puis copiez l'**URL de l'application Web** (elle finit par `/exec`).
5. Test : collez cette URL dans un navigateur. Vous devez voir `{"ok":true,"service":"weekend-nouveaux"}`.

Ouvrez `js/config.js` et collez l'URL :

```js
sheetEndpoint: "https://script.google.com/macros/s/XXXXXXXX/exec",
```

> Si vous modifiez `Code.gs` plus tard : **Déployer > Gérer les déploiements > crayon > Version : Nouvelle version > Déployer**. L'URL reste la même.

## Étape 4 : mettre le site sur GitHub

1. Sur [github.com](https://github.com) : **New repository**. Nom conseillé : `weekend-nouveaux`. Cochez **Public**. Créez-le.
2. **Décompressez le zip sur votre ordinateur** : GitHub ne décompresse pas les zip.
3. Dans le dépôt : **Add file > Upload files**. Glissez **tout le contenu** du dossier décompressé (`index.html`, `css`, `js`, `assets`, `favicon.png`, `README.md`, `.nojekyll`) pour que `index.html` soit à la racine du dépôt.
   Si `.nojekyll` n'apparaît pas (fichier caché), ce n'est pas bloquant.
4. **Commit changes**.

## Étape 5 : activer GitHub Pages

1. Dans le dépôt : **Settings > Pages**.
2. **Source** : *Deploy from a branch*. **Branch** : `main`, dossier `/ (root)`. **Save**.
3. Après 1 à 2 minutes, le site est en ligne à l'adresse affichée en haut de la page :
   `https://VOTRE-NOM.github.io/weekend-nouveaux/`

C'est ce lien que vous partagez.

## Étape 6 : tester les deux formulaires

1. Ouvrez le lien. Remplissez le formulaire **nouveau** avec un faux nom : une ligne doit apparaître dans l'onglet `Nouveaux`.
2. Cliquez sur « Je suis ancien·ne de l'EEAMK », remplissez le formulaire avec un autre faux nom : une ligne doit apparaître dans `Anciens`.
3. Regardez le `Tableau de bord` : les compteurs doivent bouger.
4. Supprimez les lignes de test (sélectionnez la ligne, clic droit, *Supprimer la ligne*).

Si la page ne montre pas la dernière version, rechargez en forçant (Ctrl+Maj+R).

---

## Gérer les binômes et les subventions (dans le Google Sheet)

1. Ouvrez l'onglet `Binômes`.
2. Colonne **Ancien** : choisissez un ancien dans la liste déroulante (elle se remplit avec les inscrits de l'onglet `Anciens`).
3. Colonne **Nouveau** : choisissez le nouveau (liste issue de l'onglet `Nouveaux`). Servez-vous de la colonne « Veut un cadeau » et de « Nouveau connu » de l'onglet `Anciens` pour faire les paires.
4. La colonne **Subvention demandée** se remplit seule d'après la réponse de l'ancien.
5. Cochez **Cadeau prêt ?** puis **Cadeau remis ?** (Oui ou Non) au fil du temps. Notez ce que vous voulez dans **Remarques**.
6. Le `Tableau de bord` indique combien de nouveaux et d'anciens n'ont pas encore de binôme.

Rappel : un ancien prépare le cadeau d'un seul nouveau. Les organisateurs contactent chacun sur WhatsApp, le site ne forme pas les paires tout seul.

## Faire circuler l'invitation

- Partagez le lien du site, pas seulement l'affiche : la page donne envie et permet de répondre tout de suite.
- Le texte envoyé quand quelqu'un clique sur « Inviter » se change dans `js/config.js` (`messageInvitation`).
- Le bouton « Partager l'affiche » envoie l'image depuis un téléphone. Sur ordinateur, « Télécharger l'affiche » l'enregistre.
- Demandez aux anciens de relayer le lien à leurs contacts nouveaux : c'est le moyen le plus efficace.

## Ajouter les photos du concours et de la jeunesse

1. Renommez votre photo de nourriture en `concours.jpg` et celle de la jeunesse en `jeunesse.jpg` (format JPG, idéalement moins de 500 Ko chacune).
2. Sur GitHub : ouvrez le dossier `assets/img`, **Add file > Upload files**, déposez les deux fichiers, **Commit changes**.
3. Rechargez le site dans 1 à 2 minutes : les photos remplacent d'elles-mêmes les visuels de remplacement. Rien d'autre à modifier.

## Modifier le contenu

| Je veux changer... | Où |
|---|---|
| Date, heure, compte à rebours | `js/config.js` : `debut` et `fin` |
| Heure du culte du dimanche (10h) | `js/config.js` : `dimanche` (date et heure), et les textes « dès 10h » dans `index.html` |
| Adresse, numéros WhatsApp | `js/config.js` |
| Liens Facebook, Instagram, TikTok | `js/config.js` : `reseaux` (vide = masqué) |
| Textes « un référent sera là » par école | `js/config.js` : `etablissements` |
| Message de partage | `js/config.js` : `messageInvitation` |
| Textes du programme, de la section cadeau, FAQ | `index.html` |
| Options « ancien depuis » | `index.html`, liste `<select id="a-anc">` |
| Couleurs | `css/style.css`, en haut (`:root`) |
| Photos | remplacez les fichiers de `assets/img/` en gardant les noms |
| **Photo de nourriture** (concours culinaire) | ajoutez un fichier `assets/img/concours.jpg` : elle remplace automatiquement le visuel « Équipe A contre Équipe B » |
| **Photo de la jeunesse** | ajoutez un fichier `assets/img/jeunesse.jpg` : elle remplace automatiquement le visuel « Jeunesse » |

Pour modifier un fichier sur GitHub sans rien installer : ouvrez-le dans le dépôt, clic sur le crayon, modifiez, **Commit changes**.

## Problèmes fréquents

- **« L'inscription en ligne n'est pas encore activée »** : `sheetEndpoint` est vide dans `js/config.js`.
- **Formulaire « envoyé » mais rien dans le Sheet** : le déploiement n'est pas réglé sur *Tout le monde*, ou le script est collé dans un autre Sheet. Refaites l'étape 3.
- **Un nouvel onglet manque, ou le Tableau de bord affiche une erreur** : exécutez à nouveau la fonction `installer`.
- **Le numéro WhatsApp perd son « + »** : exécutez `installer` pour remettre la colonne en format texte.
- **Les listes déroulantes de `Binômes` sont vides** : elles se remplissent dès qu'il y a des inscrits.
- **Après le 12 décembre**, le compte à rebours affiche seul un message de remerciement.

## Données personnelles

Le Sheet contient des noms et numéros : ne le partagez qu'avec les organisateurs, et supprimez-le quand l'opération est terminée. L'URL du script est visible dans le code du site (c'est normal) : elle permet seulement d'**ajouter** des lignes, pas de lire le Sheet.
