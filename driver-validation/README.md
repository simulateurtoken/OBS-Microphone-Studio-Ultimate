# OMS 2.1 — validation du pilote et de la distribution

## État réel
Le transport PCM16 stéréo 48 kHz sous `driver-core/pcm` est indépendant du
prototype float précédent. Il est original, sans allocation et sans virgule
flottante dans le chemin audio. Les tests locaux vérifient l'ordre des canaux,
le silence, le débordement (conservation des données récentes), le recyclage de la
file, la séparation entre deux instances, l'effacement lors des changements
d'état et le rejet des paquets hors limites. La capacité de 4096 trames correspond
à 85,3 ms de stockage maximal, pas à une mesure de latence.

Le pilote WaveRT a été compilé sous WDK et le catalogue a été généré sans erreur
ni avertissement dans [le build 50809011475](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/actions/runs/50809011475).
InfVerif s'est terminé avec le code 0. Le pilote n'a cependant jamais été chargé
ou essayé dans un laboratoire, et il n'est pas signé. Aucun fichier de
production n'est livré. Consulter le [dossier de pré-certification](CERTIFICATION.md)
pour les preuves, le protocole et la liste des essais restants.

## Contrat restant pour PortCls/WaveRT
- Un adaptateur par câble, deux endpoints identifiés par des GUID propres et un
  ID matériel propre. Noms : Microphone Studio Virtual Audio Input (render) et
  Microphone Studio Virtual Mic (capture).
- Un seul flux système de chaque direction par câble; conversion de format par
  le moteur audio partagé. Format natif PCM16 stéréo 48 kHz. Autres formats
  explicitement négociés et testés ou refusés. Aucune conversion sauvage.
- Allocation non paginée de la file et des tampons; appels bornés à 1024 trames;
  pas de pointeur utilisateur en DPC. Position et notifications WaveRT basées
  sur une horloge monotone commune; synchronisation des callbacks; mesures de
  dérive et correction sans bloquer le chemin audio.
- Remise à zéro après STOP/PAUSE, changement de flux et reprise d'alimentation.
  Arrêter et drainer les callbacks avant de libérer l'adaptateur; examiner
  PnP, retrait surprise, veille, reprise et fermeture concurrente.
- Interdire la capture de données protégées; respecter les droits audio Windows,
  absence de capture silencieuse du microphone physique. Pas de modification
  des périphériques par défaut. Révision sécurité du code noyau indispensable.
- INF et catalogue définitifs, installation et désinstallation propres,
  test avec HVCI/Secure Boot activés. Aucun changement de paramètres de sécurité.
  Base documentaire : https://learn.microsoft.com/en-us/windows-hardware/drivers/audio/sample-audio-drivers

## Contrôle de signature et EXE
`verify-package.ps1` est un contrôle de distribution pour un paquet **déjà**
approuvé par l'éditeur et Microsoft. Il exige un manifeste de hashes issu d'une
relecture indépendante, un SignTool Microsoft validé, un INF, un SYS et un CAT,
et vérifie la couverture de chaque fichier par le catalogue (/kp /c).
Forme du manifeste (aucun hash fictif n'est accepté) :
```json
{"catalog":"oms.cat","files":[{"name":"oms.cat","sha256":"..."},{"name":"oms.inf","sha256":"..."},{"name":"oms.sys","sha256":"..."}]}
```
Le candidat d'installateur unique refuse désormais de se compiler sans cette
validation. Vérifier séparément que le setup du pilote signé embarque précisément
le paquet vérifié. Le script ne signe aucun fichier et ne publie rien.
La certification HLK, le contrôle du véritable éditeur et la signature du lanceur
restent distincts. Voir https://learn.microsoft.com/windows-hardware/drivers/dashboard/driver-signing-offerings

## Probe WASAPI
`AudioProbe` est un outil de validation Windows, dépendant de NAudio 2.2.1, pas
une dépendance de l'application publique. Il exige une activation explicite et
deux endpoints OMS nommés sans ambiguïté. Dans un laboratoire Windows autorisé
avec le véritable pilote déjà signé et installé, il génère un signal de faible
amplitude sur l'endpoint de rendu, mesure le signal sur la capture et ne conserve
ni fichier audio ni enregistrement. Il ne modifie aucun réglage Windows.
Un test positif démontre un passage audio basique, pas une latence faible ni une
certification. La compilation CI ne réalise pas la capture et ne remplace pas
les essais Windows réels, Discord, OBS, soundboard et profils.

## Conditions avant toute diffusion
- [x] Candidat PortCls/WaveRT, INF/CAT, compilation WDK et InfVerif.
- [ ] Revue noyau indépendante et exécution réelle sur système Windows dédié.
- [ ] Tests HLK et validation Microsoft par un éditeur habilité.
- [ ] Vérification cryptographique et correspondance du paquet dans le setup.
- [ ] Tests de flux audio, latence, pertes, état, confidentialité et désinstallation.
- [ ] Build signé du setup application, setup pilote, puis EXE unique.
- [ ] Installation sur Windows propre avec protections activées, vérification
      de Voice FX et soundboard, tests OBS/Discord, redémarrage, désinstallation,
      mises à jour et reprise après échec.
- [ ] Publication seulement après revue et accord du mainteneur.
