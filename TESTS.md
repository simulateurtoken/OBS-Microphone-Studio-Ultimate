# Vérification locale — 20 décembre 2026

- Installation npm depuis le verrou réussie (`npm ci --ignore-scripts`), sous Linux.
- 8/8 tests Node : pont et jeton Stream Deck ; contrôle IPC ; connexions OBS locales ;
  configuration de mise à jour ; rejet de signatures simulées invalides ; dépôt
  et sujet de certificat ; empreinte SHA512 des octets définitifs.
- Analyse syntaxique des scripts Node et des trois fichiers YAML de workflow : réussie.
- La commande de validation stable refuse bien la configuration vide et la bêta.
- Compilation du dossier Windows x64 `dist/win-unpacked` réussie sous Linux ;
  présence des modules nouveaux et conservés dans app.asar vérifiée.
- Audit npm de production : 0 vulnérabilité connue signalée. Audit global :
  11 modérées, 0 élevée, 0 critique. Le remplacement de tar a corrigé
  l'alerte élevée antérieure. Les alertes modérées restantes concernent les
  outils de construction, notamment glob/minimatch/temp/rimraf, dont certaines
  mises à niveau casseraient les API historiques. Elles doivent être examinées
  et traitées avant publication publique ; le rapport n'est pas une garantie de sécurité.
- Le flux SignPath complet, les deux signatures, l'installateur NSIS
  issu de ce nouveau workflow, le lancement Windows, l'audio, OBS,
  Stream Deck et la mise à jour réelle ne sont pas validés. Aucun
  service externe ou compte éditeur n'est connecté. Aucune signature émise.
- Le paquet livré est un projet source, pas un programme exécutable ni une
  candidature soumise. La version beta.2 du site reste inchangée.


## Retour d'usage externe — consigné le 23 décembre 2026

Voir [rapport utilisateur 001](USER_TEST_001.md) : usage déclaré en direct durant environ 3 à 4 heures sous Windows 10 avec un micro-casque Razer, plusieurs effets et tonalités testés, aucun bug signalé. Version exacte non confirmée ; il ne s'agit pas d'une vérification indépendante des sources courantes ni d'une validation d'installation ou de signature.
