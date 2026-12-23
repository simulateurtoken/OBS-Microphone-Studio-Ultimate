# Tutoriels — Microphone Studio Ultimate

Pour les personnes disposant déjà d'une version autorisée fonctionnelle ou les développeurs dans leur environnement de test. Les libellés varient selon les bêtas. Ne pas contourner les protections Windows.

## 01 · Détecter et choisir son micro

1. Branchez le micro ou le micro-casque, puis vérifiez l'entrée dans les paramètres de son Windows.
2. Dans l'application, ouvrez Micros connectés ou l'assistant, détectez les périphériques et sélectionnez l'entrée correspondant à votre matériel.
3. Parlez normalement et vérifiez que le niveau réagit. Si Windows ne donne qu'un nom générique, utilisez le profil universel.
4. Si le micro se déconnecte, arrêtez le traitement, rebranchez-le puis relancez la détection.

## 02 · Calibrer le niveau et le bruit

1. Ouvrez Égaliseur / diagnostic ou l'assistant ; gardez les réglages habituels de gain et votre distance normale.
2. Mesurez le bruit ambiant en silence, puis mesurez votre voix en parlant à un niveau confortable.
3. Examinez les seuils proposés et ajustez progressivement. Ne cherchez pas à obtenir une valeur universelle.
4. Écoutez un court enregistrement local avant de modifier vos réglages en direct.

## 03 · Connecter OBS et appliquer les filtres

1. Dans OBS, ouvrez Outils → Paramètres du serveur WebSocket ; vérifiez que le serveur est activé et relevez le port.
2. Dans Connexion OBS, renseignez l'adresse locale `ws://127.0.0.1:4455` (ou le port configuré) et le mot de passe OBS. Ne le partagez pas.
3. Choisissez la source micro, exportez une sauvegarde indépendante des filtres et arrêtez une diffusion en cours avant de les modifier.
4. Appliquez les filtres standards compatibles, puis comparez un enregistrement avant/après. Ajustez le résultat à l'écoute.

## 04 · Modifier sa voix et l'envoyer vers OBS

1. Dans Modificateur de voix, choisissez le microphone et commencez par une écoute au casque à faible volume.
2. Activez la voix, essayez un effet comme Robot et ajustez la tonalité. Arrêtez le traitement avant de changer de périphérique.
3. Si un câble virtuel compatible est déjà installé, sélectionnez son périphérique de lecture comme sortie de l'application (par exemple CABLE Input).
4. Dans OBS, ajoutez une capture d'entrée audio qui correspond à son périphérique d'enregistrement (par exemple CABLE Output). Coupez temporairement la source du micro d'origine pour éviter le doublon.
5. Faites un enregistrement local et écoutez-le ; revenez à Naturelle ou arrêtez le traitement quand nécessaire.

## 05 · Sound Alerts et sons personnels

1. Dans les sources récentes, ouvrez Sound Alerts ; une bêta antérieure peut afficher Soundboard / commandes.
2. Choisissez un effet disponible ou importez un fichier que vous avez le droit d'utiliser. Commencez à faible volume.
3. Choisissez la sortie audio, lancez puis arrêtez la lecture. Vérifiez le mélange dans OBS si vous utilisez un routage virtuel.
4. Ne partagez pas d'audio privé. Les fonctions de raccourcis et les catégories peuvent varier selon la version.

## 06 · Profils, Stream Deck et dépannage

1. Sauvegardez vos paramètres dans Mes profils ; exportez une copie indépendante avant une modification importante.
2. Le plugin Stream Deck est fourni dans les sources. Utilisez uniquement des modules validés et compatibles. Le pont local s'active volontairement ; ne communiquez jamais son jeton.
3. Si OBS est inaccessible, vérifiez l'adresse, le port, l'activation du serveur et le mot de passe. Ne désactivez pas les protections réseau.
4. Si le son dédouble, vérifiez que seule la source audio souhaitée est active. Si le signal sature, baissez progressivement le gain ou la sortie.
5. Pour un problème reproductible, notez la version, les étapes et le comportement dans un ticket GitHub anonymisé.
