# English Pas à Pas

Jeux d'anglais pour débutants et intermédiaires francophones, proposés par l'Anndaal English Club.

L'application s'ouvre sur une page d'accueil ; le bouton « Accueil », en haut, permet d'y revenir à tout moment. En haut aussi, chacun choisit la vitesse de la voix : lente, normale ou rapide (le choix est gardé sur l'appareil).

Chaque unité commence par une courte histoire (Amina, sa famille et son collègue Kofi) à écouter et à lire à voix haute, suivie d'une petite leçon et de 8 jeux tirés de l'histoire, dont 2 à l'oral.

## Fichiers
- `index.html` : la page
- `style.css` : la mise en forme
- `data.js` : les unités, les mots et les leçons
- `stories.js` : les histoires, les questions, les phrases à trous et les questions pour le club
- `art.js` : les illustrations dessinées
- `app.js` : le fonctionnement (jeux, micro, points, installation)
- `audio/` et `audio.js` : les voix enregistrées (voix de synthèse Kokoro : une narratrice et une voix par personnage). Si une phrase n'a pas de fichier audio, l'application utilise la voix du téléphone. Après l'ajout ou la modification d'une phrase, il faut produire son audio.
- `sw.js` et `manifest.webmanifest` : l'installation sur le téléphone et le fonctionnement hors ligne (changer `VERSION` dans `sw.js` à chaque mise à jour)
- `icons/` : les icônes de l'application

Le micro fonctionne dans Chrome (ordinateur, Android) et Safari (iPhone), avec une connexion internet. L'application s'installe depuis Chrome (« Installer l'application ») et fonctionne ensuite sans internet, sauf les exercices au micro. La progression est enregistrée sur l'appareil de chaque joueur.
