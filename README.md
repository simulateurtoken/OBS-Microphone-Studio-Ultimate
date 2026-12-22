# Microphone Studio Ultimate — projet open source (préparation)

Ce dépôt contient le code source, pas un installateur certifié. La signature SignPath est en attente ; aucun EXE signé n’est publié.

Voir [SIGNPATH.md](SIGNPATH.md) pour le dossier de publication gratuite, [LICENSE](LICENSE) pour la licence et [SECURITY.md](SECURITY.md) pour la sécurité. La bêta existante reste non signée.

# Microphone Studio Ultimate 2.0 bêta

Voir PUBLICATION.md pour la compilation, le plugin Stream Deck, le système GitHub Releases et les limites de validation. Les anciens chapitres ci-dessous décrivent l’historique ; les raccourcis vocaux par défaut ont été supprimés.

# OBS Microphone Studio — v0.3.0

## Windows : installation et lancement
1. Installez Node.js LTS.
2. Décompressez l'archive.
3. Ouvrez PowerShell dans le dossier du projet.
4. Lancez `npm install`.
5. Lancez `npm start`.

Pour construire un installateur Windows : `npm run dist`. Le fichier sera placé dans `dist`.

## Fonctions de cette version
- Sound Alerts : 30 effets audio synthétisés originaux, filtrés par catégorie et recherche, volume individuel, import local de sons personnels, lecture et arrêt. Les sons sont disponibles comme actions du plugin Stream Deck existant et peuvent être routés vers OBS, Discord ou les jeux via une sortie audio virtuelle configurée. Aucun son tiers incorporé.
- Recherche de microphones dans l’assistant avec cinq suggestions maximum, sans distinction de casse ou d’accents. Ajout, import/export et comparaison dans les outils repliables de l’assistant.
- Assistant de réglage de départ.
- Détection des entrées audio Windows via l'API média du navigateur intégré.
- Analyse locale en direct du niveau RMS et des crêtes.
- Calibration simple du bruit de fond (estimation statistique, pas une analyse IA).
- Connexion à OBS via OBS WebSocket (port par défaut 4455).
- Récupération des sources audio candidates.
- Ajout/mise à jour des filtres standards de suppression du bruit, noise gate, compresseur et limiteur.
- Profils locaux, import/export JSON.

## Configuration OBS WebSocket
Dans OBS Studio : Outils → Paramètres du serveur WebSocket → activer le serveur.
Conservez l'adresse locale `ws://127.0.0.1:4455`, vérifiez le port et utilisez le mot de passe configuré dans OBS.

## Confidentialité et sécurité
- Le microphone n'est capturé que lorsque l'utilisateur clique sur Démarrer l'analyse ou Calibrer.
- Le flux audio est traité localement et n'est pas enregistré ni envoyé à un serveur.
- Le mot de passe OBS est transmis au processus local Electron et n'est pas sauvegardé par l'application.
- L'application ne modifie OBS qu'après clic explicite et confirmation.
- N'exposez pas le port WebSocket OBS sur Internet. Préférez la connexion locale.

## Limites connues
- Windows ne fournit pas toujours la marque/le modèle du microphone dans le nom du périphérique : la détection affiche le nom du pilote.
- L'estimation du bruit dépend du silence réel pendant la calibration et du gain matériel.
- Le niveau RMS affiché en dBFS n'est pas une mesure acoustique calibrée en dB SPL.
- Les filtres appliqués sont des valeurs de départ ; vérifiez la compatibilité des paramètres avec votre version OBS.
- Aucun égaliseur natif universel n'est ajouté. Un plugin EQ compatible est nécessaire pour un égaliseur paramétrique.
- L'outil ne remplace pas l'écoute au casque ni une vérification d'enregistrement.

## Architecture
Electron + renderer Web Audio API + obs-websocket-js.

## Nouveautés
40 références, spectre en direct, mesure de voix sur 8 secondes, calibration des seuils, export JSON des filtres OBS. Les réglages restent heuristiques, sans IA ni EQ interactif ni restauration automatique. Test Windows et OBS nécessaire.

## Version 1.0 bêta
Catalogue étendu à 133 références indicatives, comparateur de caractéristiques, égaliseur local à cinq bandes avec courbe de réponse et retour casque volontaire, diagnostic statistique, restauration des filtres avec tentative de retour arrière. Les modèles et caractéristiques ne sont pas vérifiés individuellement auprès des fabricants. Les réglages restent des estimations. Le diagnostic n'est pas une IA entraînée. L'EQ n'est pas automatiquement transféré à OBS. Avant restauration, exportez une sauvegarde indépendante et arrêtez votre diffusion. La restauration peut échouer si un plugin manque. Lancer.bat démarre le projet après installation de Node.js LTS ; Construire.bat tente de générer un installateur Windows dans dist. Aucun exécutable compilé n'est fourni. Syntaxe JavaScript vérifiée, tests Windows et OBS réels non réalisés.

## Catalogue étendu 1.1
Références indicatives issues de connaissances générales, non vérifiées individuellement auprès des fabricants. Les profils sont des points de départ, pas des mesures certifiées. Le modèle Universel permet de régler une entrée inconnue. Import/export JSON : tableau de fiches avec brand, model, type, capsule.

## Voice FX Studio (1.2 bêta)
14 presets locaux, pitch approximatif par AudioWorklet, filtres, modulation et écho. Les effets sont des simulations, pas des clones de voix. La sortie est sélectionnable après détection des périphériques. Utilisez un casque et commencez à faible volume. Pour OBS/Discord, un câble audio virtuel installé séparément est nécessaire : sélectionnez son périphérique de lecture dans Voice FX puis son périphérique d'enregistrement dans OBS/Discord. Désactivez la source micro originale pour éviter les doublons. Échap revient à la voix naturelle dans la fenêtre de l'application. Pas de raccourci global, de soundboard ni d'intégration Stream Deck dans cette version. Les tests matériels Windows restent à réaliser.

## 1.3 — Streamer Edition
Soundboard locale : import de fichiers audio (30 Mo maximum par fichier), volume individuel, lecture et arrêt, stockage IndexedDB. Sélectionnez un casque ou une sortie virtuelle déjà installée. Les raccourcis sont vides par défaut et désactivés à chaque lancement ; les assignations sont conservées. Stream Deck : utilisez une action Système / Raccourci avec la combinaison choisie. Pas de plugin natif. Aucun raccourci Échap pour modifier la voix. Tests Windows et matériels nécessaires.
