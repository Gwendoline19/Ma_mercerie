# Ma mercerie — installation

Appli web installable (PWA) : tissus, mercerie, patrons/tutos PDF, projets, souhaits, et un panier pour les achats. Mode clair ou sombre.
Les données vivent dans le téléphone (IndexedDB), l'appli marche hors connexion, et une synchro Google Drive est possible en option.

## 1. Mettre l'appli en ligne (gratuit, GitHub Pages)

1. Crée un dépôt GitHub, par exemple `ma-mercerie`. Il peut être public : il ne contient que le code, jamais tes données.
2. Mets-y les 7 fichiers de ce dossier à la racine : `index.html`, `sw.js`, `manifest.webmanifest`, `icon-v2-192.png`, `icon-v2-512.png`, `apple-touch-icon-v2.png` et ce `LISEZMOI.md`.
3. Va dans **Settings → Pages**, puis choisis *Source : Deploy from a branch*, branche `main`, dossier `/ (root)`.
4. Au bout d'une minute environ, l'appli est en ligne sur `https://TON-PSEUDO.github.io/ma-mercerie/`.

Netlify marche aussi : il suffit de glisser-déposer le dossier sur app.netlify.com/drop.
L'appli doit être servie en **HTTPS**, sinon elle ne s'installe pas et ne marche pas hors connexion.

## 2. Installer l'appli sur le téléphone

- **iPhone** : ouvre l'adresse dans **Safari**, touche Partager, puis *Sur l'écran d'accueil*.
- **Android** : ouvre l'adresse dans **Chrome**, touche le menu ⋮, puis *Installer l'application* (ou *Ajouter à l'écran d'accueil*).

Lance ensuite l'appli depuis son icône. Les données sont liées au navigateur dans lequel tu l'as installée.
Sur iPhone, les données de l'appli installée sont séparées de celles de Safari.

## 3. Sauvegardes

Le bouton **Sauvegarde & Drive** permet de :
- exporter un fichier `.json`, avec ou sans photos et PDF, à garder dans Fichiers, dans le Drive ou ailleurs ;
- restaurer ce fichier, par exemple sur un nouveau téléphone ;
- coller le texte « Sauvegarde » copié depuis l'ancienne version Claude pour récupérer ces données (sans les photos ni les PDF).

## 4. (Optionnel) Synchronisation Google Drive

Ça te prend environ 10 minutes, une seule fois.

1. Va sur https://console.cloud.google.com, puis crée un projet (par exemple « Ma mercerie »).
2. Dans **API et services → Bibliothèque**, active **Google Drive API**.
3. Configure l'**écran de consentement OAuth** :
   - choisis le type **Externe** ;
   - mets le nom de l'appli et ton e-mail ;
   - dans *Utilisateurs test*, ajoute ton adresse Gmail.
   Tu peux laisser l'appli en mode « Test », c'est suffisant pour un usage perso.
4. Dans **Identifiants → Créer des identifiants → ID client OAuth**, choisis le type **Application Web**.
   - Dans *Origines JavaScript autorisées*, ajoute `https://TON-PSEUDO.github.io`, sans le chemin et sans `/` à la fin.
5. Copie l'**ID client** (il se termine par `.apps.googleusercontent.com`).
6. Dans l'appli, ouvre **Sauvegarde & Drive**, colle l'ID, puis touche *Enregistrer l'ID* et *Envoyer sur Drive*.

L'appli crée un dossier **Ma mercerie** dans ton Drive. Il contient le fichier de données ainsi que tes photos et tes PDF.
Elle n'a accès qu'aux fichiers qu'elle a créés elle-même (autorisation `drive.file`).

**Comment marche la synchro :**
- Après la première connexion à Google, chaque modification est envoyée sur Drive automatiquement pendant environ 1 heure.
- Ensuite, un bouton *Synchroniser* apparaît sous l'en-tête : un appui suffit.
- Sur un autre appareil, *Récupérer depuis Drive* remplace le contenu local par celui du Drive.
- Évite de modifier sur deux appareils en même temps : c'est le dernier envoi qui gagne.

## 5. Mettre à jour l'appli

1. Remplace les fichiers modifiés sur GitHub.
2. Dans `sw.js`, augmente le numéro de la ligne `const VERSION = 'mercerie-v11'` (par exemple `v12`).
3. Sur le téléphone, la mise à jour se fait toute seule : l'appli la télécharge en arrière-plan quand tu l'ouvres, puis l'applique au lancement suivant.
   - Sur iPhone, il faut fermer complètement l'appli (balayer vers le haut dans le sélecteur d'apps) avant de la relancer.
   - GitHub Pages peut mettre jusqu'à 10 minutes à publier la nouvelle version.

Tes données ne sont jamais touchées par une mise à jour.
