# Publication — version 2.0.0-beta.1

## Installer Windows
Sur Windows 10/11 x64, exécuter `npm ci`, `npm test`, puis `npm run dist` avec Node 24. Le dossier dist contient le résultat NSIS.
Ne pas diffuser publiquement de programme non signé avant un test réel. Une alerte SmartScreen est possible pour une version non signée. Ne pas contourner les avertissements de sécurité.
Les données résident dans le profil utilisateur Electron ; l'identifiant d'application historique est conservé. Faire une sauvegarde des données avant installation.

## Mises à jour
Le fichier release-config.json est vide par défaut : aucune connexion de mise à jour n'est effectuée. Pour activer :
1. Créer un dépôt GitHub public contrôlé par l'éditeur et renseigner owner, repo et le nom exact du signataire Authenticode dans release-config.json AVANT compilation.
2. Configurer un certificat de signature Windows valide dans le système de compilation (CSC_LINK, CSC_KEY_PASSWORD comme secrets, jamais dans le dépôt). Le script impose la signature pour une configuration de publication complète. Contrôler les artefacts et app-update.yml, et vérifier la signature Authenticode.
3. Le workflow Windows génère les artefacts sans les publier. Après tests réels, créer manuellement une release avec le tag correspondant à la version et joindre EXE, blockmap et latest.yml générés. Les builds bêta ne sont pas proposés sur le canal stable. Pour un lancement stable, incrémenter à une version stable (ex. 2.0.0).
4. L'application signée vérifie périodiquement les mises à jour via electron-updater et la configuration GitHub embarquée, télécharge une mise à jour disponible et demande une action explicite pour redémarrer. Pas de rétrogradation. Test de signature et de mise à jour de bout en bout indispensable sur Windows.
Aucun dépôt, certificat ou release GitHub n'a été créé par cette livraison.

## Stream Deck
Le dossier stream-deck/com.omsultimate.controller.sdPlugin contient un plugin Node 24 pour Stream Deck 7.1+.
Installer le CLI Elgato officiellement et valider/packager le dossier avec `streamdeck validate <dossier>` puis `streamdeck pack <dossier>` ; le package peut être installé avec Stream Deck. Voir https://docs.elgato.com/streamdeck/sdk/ .
Dans OMS, onglet Soundboard/commandes, activer le pont et copier le jeton. Dans Stream Deck, ajouter Commande OMS, saisir le jeton, actualiser la liste et choisir la commande. Après redémarrage du pont, copier le nouveau jeton. Le service écoute uniquement 127.0.0.1:47638, refuse les requêtes sans jeton et les requêtes avec Origin. Les effets et sons sont contrôlés sans raccourci. Les boutons signalent succès/échec de la commande, pas l'état audio réel en permanence. Les raccourcis clavier restent désactivés et non assignés par défaut.

## Tests réels à effectuer avant publication
- Windows 10/11 x64 : installation, lancement, mises à niveau, désinstallation et persistance.
- OBS : découverte, ajout et restauration des filtres, tests selon version OBS et plugins.
- Capture micro, latence, niveaux, qualité FX, son et câble virtuel ; aucun pilote n'est fourni.
- Stream Deck : validation du manifeste Elgato, intégration avec l'appareil physique, commandes et réassignations.
- Mise à jour signée sur un dépôt de test : intégrité, rejet de signature incorrecte, mise à niveau et conservation des profils.
Les références de catalogue sont indicatives ; l'analyse est statistique, non une IA entraînée. Le projet est indépendant d'OBS Project et Elgato. Examiner les licences des dépendances et la marque avant publication commerciale.

## Bilan de la livraison
- Installation des dépendances npm et compilation de l'application Windows x64 dans dist/win-unpacked réussies.
- La cible NSIS electron-builder standard a échoué faute de Wine dans l'environnement Linux. Le fichier partiel n'est pas distribuable. Le script scripts/beta-installer.nsi permet de construire un installateur bêta indépendant à partir de win-unpacked. Ce dernier ne convient pas à la distribution auto-updatable ; utiliser la cible standard signée sous Windows pour celle-ci.
- Le CLI Elgato a validé le manifeste et créé le fichier .streamDeckPlugin. Aucun appareil physique n'a été testé.
- Tests Node : authentification, refus des requêtes avec Origin, filtrage des actions, configuration de mises à jour désactivée sans publication. Syntaxe JS vérifiée. Aucune validation complète Windows, OBS, Stream Deck ou audio n'a été réalisée.
- Site : site de test privé ; la distribution publique est en préparation.

## Correctif sécurité 2.0.0-beta.2 — 20 décembre 2026

- Dépendance semver épinglée à 7.8.6 pour electron-updater et app-builder-lib ; audit npm de production : 0 vulnérabilité signalée lors du contrôle.
- IPC limité à la fenêtre et à la frame principale, sandbox Electron et politique CSP, capture audio limitée à la page locale, échappement des données importées, limite de taille pour les profils, connexion OBS exclusivement sur localhost / loopback.
- Tests Node : cinq réussis, dont rejet IPC et adresses non locales. Les tests ne couvrent pas les périphériques audio, le rendu Electron effectif ni l'installation sous Windows. Audit complet incluant les outils de compilation : 12 alertes (11 modérées et 1 élevée), à résoudre avant publication.
- npm run dist:signed et workflow Windows refusent une configuration d'éditeur vide ; le workflow exige une signature Authenticode valide avant de produire un artefact de publication. Les clés et les identifiants doivent être gérés par l'éditeur responsable, pas par le site ni par le code.
- Option Microsoft Store : préparer un paquet MSIX compatible et soumettre le produit à la certification du Store avec un compte éditeur vérifié. Le Store signe les paquets MSIX après certification. Le paquet MSIX et la soumission ne sont pas réalisés. Une signature Authenticode hors Store ne garantit pas immédiatement la réputation SmartScreen.
- La version bêta privée n'est pas signée et les mises à jour restent désactivées. Ne pas contourner SmartScreen. La version publique requiert la résolution des alertes de compilation, les tests Windows et une distribution certifiée.
