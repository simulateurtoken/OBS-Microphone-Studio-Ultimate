# 2.0.0-beta.3 — candidat source, non publié

Correctifs proposés à partir de la révision bêta.2 `52947d04c0f88d27b96f5329a3a7f2c7af11bf68`. Cette branche de développement ne constitue pas une release signée.

- CI Windows : compilation maintenue, aucun téléversement d'installateur non signé par le workflow de tests.
- OBS : état de connexion propagé au renderer, opérations sérialisées, filtres validés avant modification, tentative de rollback ciblé lors d'un échec partiel, sauvegarde de secours lors de restauration. En cas d'interruption OBS, restauration impossible à garantir ; conserver une sauvegarde externe.
- Audio : cycle de vie commun pour analyse, EQ et effets ; arrêt pendant initialisation, nettoyage des pistes/contextes et des lectures, arrêt sur modification des périphériques, redémarrage manuel. Cette stratégie conservatrice peut interrompre l'audio lors d'un changement de périphérique non lié.
- Soundboard : deux lectures simultanées maximum ; volume de lecture multiplié par 0,5 (les réglages de volume personnels restent enregistrés), plafond de bibliothèque personnelle 500 Mio pour les nouveaux imports. Aucun fichier existant supprimé.
- Stockage : lecture défensive des profils et micros JSON ; sauvegardes OBS limitées à 5 Mo ; sauvegarde du volume des presets voix. Les imports et la migration plus approfondis restent à valider.
- Version sources, lockfile, preload, affichage et badge alignés. Licence projet et notices tiers explicitement incluses dans la configuration de packaging ; inventaire réel des dépendances distribuées à vérifier.
- Tests Node : tests existants conservés, nouveaux scénarios de cycle de vie audio, connexion OBS simulée/rollback, règle CI et cohérence version.

## Reste à réaliser avant diffusion

Vérifier sur Windows le démarrage, le routage audio, les modifications de périphériques, les niveaux, OBS et Stream Deck, installation/désinstallation et tests prolongés. Les tests Node simulés ne démontrent pas le fonctionnement matériel. Vérifier l'intégralité des licences et signatures des composants réellement distribués, configurer légitimement la signature, durcir les workflows et protections de branche, tester l'updater sur des versions signées. Les artefacts historiques de l'ancienne CI restent à traiter séparément par le mainteneur. Le workflow SignPath manuel n'a pas été lancé ; les intermédiaires de signature nécessitent une politique de visibilité adaptée avant utilisation. Pas de nouvelle release, de certificat, de signature ou de distribution.
