# Privacy Policy / Politique de confidentialité

**Project / Projet :** OBS Microphone Studio Ultimate  
**Updated / Mise à jour :** 22 December 2026 / 22 décembre 2026  
**Scope / Périmètre :** desktop application and its bundled Stream Deck integration, source version 2.0.0-beta.3 / application de bureau et intégration Stream Deck fournie, code source de la version 2.0.0-beta.3.

## English

### Audio and device access

The application accesses audio device information and may request microphone access when you use device detection, analysis, calibration, equalizer monitoring or voice effects. Audio samples and analysis results are processed on your computer. The application does not implement cloud audio processing, automatic upload of microphone recordings, or recording of the microphone stream to a file. Stop the active analysis, monitoring or voice effects when no longer needed.

Sound Alerts are generated locally or imported from audio files you select. Playback and voice effects are directed to the selected audio output. If you configure a virtual audio device or another application (such as OBS Studio, Discord or a game), that application may receive, record or broadcast the audio according to your choices and its own privacy settings. This project does not control those services.

### Local storage and retention

Custom microphone references, saved profiles, voice presets, assigned shortcuts and sound volumes are stored locally in the application's browser storage. Imported personal audio files, their names and associated settings are copied into the local IndexedDB database. No project account is required to use these features. The application does not implement advertising, usage analytics or an account database.

Saved information remains on the computer until removed or the local application data is cleared. You can delete saved profiles, personal sounds and shortcut assignments using their respective controls. The installer is configured to retain application data when uninstalled; uninstalling alone may not erase your settings or imported sounds. After backing up anything you want to keep, you can remove the application-specific local data using Windows file management. JSON exports and OBS filter backups are separate files created on request and remain wherever you save them until you delete them. The application cannot delete copies you have exported or shared.

### OBS Studio and Stream Deck

OBS WebSocket connections are limited to the local computer. When you connect, the OBS password is passed to the local application process for authentication; the project does not intentionally save it to persistent application storage. Source names, filter settings and OBS version information are exchanged locally to provide the requested configuration and backup functions.

The optional Stream Deck bridge listens only on the loopback interface and requires a randomly generated authentication token. It sends action identifiers and names (including imported sound names) and receives selected commands. The Stream Deck plugin uses Stream Deck's settings mechanism to store the token, action and label, and the token can be copied to the clipboard on request. Disable the bridge when not in use, and remove old plugin settings if desired. A fresh token is generated when the bridge is restarted. Global shortcuts are disabled by default on startup; only user-assigned combinations are registered when enabled. The application's shortcut assignment feature does not implement a general keystroke history.

### Network access and updates

The source version currently has its signed-release configuration empty, so the built-in update service is disabled. When a future packaged Windows release is correctly configured for signed updates, the application will contact the configured GitHub release repository to check for releases at startup and periodically (every six hours), and on manual request. An available update may be downloaded automatically, but installation requires the user's confirmation. The updater verifies the expected digital signature. GitHub may receive ordinary connection data such as IP addresses and request metadata. Microphone streams, personal sound files and saved profiles are not intentionally included in those update requests.

See [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Third-party software, virtual audio devices and online services selected by the user have their own data-processing practices; consult their applicable privacy documentation.

### Questions and changes

The public project repository is [simulateurtoken/OBS-Microphone-Studio-Ultimate](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate). For general privacy questions, use the repository's issue tracker if available. Issues are public: do not post private audio, credentials, personal information or authentication tokens. Security concerns should follow the [security policy](SECURITY.md). This notice describes the desktop application source, not the separate website, download host or third-party services. It will need review whenever the application's data handling changes.

## Français

### Audio et accès aux périphériques

L'application accède aux informations relatives aux périphériques audio et peut demander l'accès au microphone lors de la détection, de l'analyse, de la calibration, du retour de l'égaliseur ou des effets vocaux. Les échantillons audio et les résultats d'analyse sont traités sur l'ordinateur. L'application n'intègre pas de traitement audio dans le cloud, d'envoi automatique d'enregistrements du microphone ni d'enregistrement du flux micro dans un fichier. Arrêtez les fonctions de capture ou de retour audio lorsque vous n'en avez plus besoin.

Les Sound Alerts sont générées localement ou importées depuis les fichiers audio que vous sélectionnez. Les sons et effets vocaux sont dirigés vers la sortie choisie. Si vous configurez un périphérique audio virtuel ou une autre application (OBS Studio, Discord ou un jeu, par exemple), celle-ci peut recevoir, enregistrer ou diffuser l'audio selon vos choix et sa propre politique de confidentialité. Le projet ne contrôle pas ces services.

### Stockage local et conservation

Les références de microphones personnalisées, profils, préréglages vocaux, raccourcis assignés et volumes sont conservés dans le stockage local de l'application. Les fichiers audio personnels importés, leurs noms et leurs réglages sont copiés dans la base locale IndexedDB. Aucun compte auprès du projet n'est nécessaire pour utiliser ces fonctions. L'application n'intègre pas de publicité, d'outil d'analyse d'audience ni de base de comptes utilisateurs.

Les informations restent sur l'ordinateur jusqu'à leur suppression ou à l'effacement des données locales de l'application. Les profils, sons personnels et assignations de raccourcis peuvent être supprimés avec leurs commandes respectives. Le programme d'installation est configuré pour conserver les données de l'application à la désinstallation ; désinstaller le logiciel ne suffit donc pas nécessairement à effacer les réglages et les sons. Après sauvegarde des éléments à conserver, vous pouvez effacer les données locales propres à l'application via la gestion des fichiers Windows. Les exports JSON et sauvegardes des filtres OBS sont des fichiers séparés créés à votre demande, conservés à l'emplacement choisi jusqu'à leur suppression. L'application ne peut pas effacer les copies que vous avez exportées ou partagées.

### OBS Studio et Stream Deck

Les connexions OBS WebSocket sont limitées à l'ordinateur local. Lors de la connexion, le mot de passe OBS est transmis au processus local pour l'authentification ; le projet ne le sauvegarde pas intentionnellement dans le stockage persistant. Les noms des sources, les réglages des filtres et la version d'OBS sont échangés localement pour les opérations de configuration et de sauvegarde demandées.

Le pont Stream Deck facultatif écoute uniquement sur l'interface locale et exige un jeton d'authentification aléatoire. Il communique les identifiants et noms des actions (y compris les noms des sons importés) et reçoit les commandes sélectionnées. Le plugin enregistre le jeton, l'action et son libellé via le mécanisme de réglages de Stream Deck ; le jeton peut être copié dans le presse-papiers à la demande. Désactivez le pont lorsque vous ne l'utilisez pas et supprimez les anciens réglages du plugin si nécessaire. Un nouveau jeton est généré au redémarrage du pont. Les raccourcis globaux sont désactivés par défaut au lancement ; seules les combinaisons assignées par l'utilisateur sont enregistrées lorsqu'ils sont activés. La fonction d'assignation n'intègre pas d'historique général des frappes au clavier.

### Réseau et mises à jour

La configuration de publication signée est actuellement vide dans le code source ; le service de mise à jour intégré est donc désactivé. Lorsqu'une future version Windows empaquetée sera configurée pour les mises à jour signées, l'application contactera le dépôt GitHub configuré au lancement, périodiquement (toutes les six heures) et sur demande manuelle. Une mise à jour disponible pourra être téléchargée automatiquement, mais son installation nécessitera la confirmation de l'utilisateur. La signature numérique attendue sera vérifiée. GitHub peut recevoir des données habituelles de connexion, comme l'adresse IP et les métadonnées des requêtes. Les flux du microphone, fichiers audio personnels et profils sauvegardés ne sont pas intentionnellement inclus dans ces requêtes de mise à jour.

Voir la [politique de confidentialité de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Les logiciels tiers, périphériques audio virtuels et services en ligne choisis par l'utilisateur disposent de leurs propres pratiques de traitement des données ; consultez leurs notices respectives.

### Questions et évolutions

Le dépôt public du projet est [simulateurtoken/OBS-Microphone-Studio-Ultimate](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate). Pour une question générale de confidentialité, utilisez le suivi des problèmes du dépôt s'il est disponible. Les tickets sont publics : n'y publiez ni audio privé, ni identifiants, ni informations personnelles, ni jetons. Pour une question de sécurité, suivez la [politique de sécurité](SECURITY.md). Cette notice concerne le code source de l'application de bureau, et non le site séparé, l'hébergeur de téléchargement ou les services tiers. Elle devra être réexaminée si le traitement des données évolue.
