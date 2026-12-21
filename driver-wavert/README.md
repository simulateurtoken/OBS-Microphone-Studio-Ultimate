# Pilote OMS WaveRT : candidat de laboratoire non distribuable

Cette adaptation utilise le modèle WDM/PortCls WaveRT SimpleAudioSample de Microsoft
(licence Microsoft Public License (MS-PL) du dépôt amont, notices et sources conservées dans le checkout de build),
révision bc620750290b6bd463a8168ade5e54255ab9cac7. Ce n'est pas un binaire
Microsoft signé : toute modification invalide une signature originale.

Le script `prepare.py` applique les changements originaux OMS à un checkout isolé :
- câble PCM16 stéréo 48 kHz, file bornée par adaptateur, liaison des deux flux WaveRT;
- retrait des sources audio factices et du chemin d'écriture sur disque;
- contrôle d'identité des flux, silence en cas d'arrêt ou sous-alimentation;
- refus explicite du contenu protégé signalé par DRM, aucun transfert protégé voulu;
- renommage du matériel et du service Windows, INF et noms de périphériques OMS;
- protections sur tailles de tampons et nettoyage de callbacks avant destruction.

L'intégration utilise les mécanismes de notifications/positions du sample et ne
prétend pas fournir une horloge parfaite : gigue, dérive, clipping, formats négociés,
PnP, retrait surprise, reprise de veille, DRM, intégrité mémoire et HLK restent
à tester sur un véritable environnement de validation Windows. La base amont
déclare Windows 11 build 22000+ : Windows 10 n'est pas revendiqué pour ce candidat.
La compilation CI ne charge ni n'installe ce pilote, et ne publie aucun SYS ni EXE.

Le nom du périphérique peut être précédé d'une description Windows ou être
localisé. Les tests de découverte dans l'application couvrent les variantes
attendues; les noms réellement exposés doivent encore être vérifiés.

Un éditeur habilité doit réaliser la revue noyau, les tests HLK et la soumission
au Hardware Developer Program, puis fournir le paquet INF/SYS/CAT signé. Il faudra
ensuite intégrer le paquet exact dans un programme d'installation signé, effectuer
les tests sur Windows avec ses protections activées, puis empaqueter le tout via
le lanceur unique déjà présent. Ne jamais distribuer un candidat non validé.
