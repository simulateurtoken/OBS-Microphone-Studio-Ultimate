# Checklist de validation avant candidature et publication

Cette liste concerne Microphone Studio Ultimate 2.0.0-beta.2 et les futures versions candidates. Elle ne déclenche ni publication, ni signature, ni soumission. Cocher uniquement après vérification réelle et noter le commit, la version Windows/OBS, la date et le résultat (éviter toute donnée personnelle ou audio privé).

## Preuves disponibles au 23 décembre 2026

- [x] Dépôt public : [simulateurtoken/OBS-Microphone-Studio-Ultimate](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate).
- [x] Licence MIT des sources originales déclarée dans LICENSE et package.json.
- [x] [CI Windows du 22 décembre](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/actions/runs/51046160089) : installation npm, tests, audits aux seuils configurés, compilation du programme et de l'installateur, artefact non destiné à publication.
- [x] Politique de confidentialité présente : [PRIVACY.md](PRIVACY.md).
- [x] Inventaire initial des métadonnées de licences npm : [LICENSE_AUDIT.md](LICENSE_AUDIT.md).
- [ ] Licences et provenance des fichiers effectivement redistribués, notices et SBOM validés.
- [ ] Politique de signature, responsables et contrôles d'approbation confirmés.
- [ ] MFA, protections de branche et accès SignPath vérifiés par le responsable (ne publier aucun secret).
- [ ] Historique de versions réellement distribuées documenté. La [rubrique Releases](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/releases) ne contient aucune release observée au 23 décembre.
- [ ] Réputation et communauté authentiques documentées. Premier retour externe déclaré : [rapport utilisateur 001 (23 décembre 2026)](USER_TEST_001.md). Ce témoignage ne suffit pas à valider le critère de réputation ou le binaire courant.

## Tests réels Windows

Utiliser un environnement de test autorisé, sans désactiver SmartScreen, Defender ou les protections de l'appareil. Ne pas forcer le lancement d'un fichier bloqué. Si nécessaire, faire les premiers tests depuis les sources avec les outils de développement officiels ; réserver la vérification d'installation à un package de test utilisable conformément aux protections Windows.

| Test | Résultat attendu | État |
| --- | --- | --- |
| Windows 10 et 11 x64 | Le programme démarre, sans droits administrateur inutiles. | À faire |
| Installation NSIS | Choix du dossier, avertissements pertinents, raccourcis et identité produit cohérents. | À faire |
| Désinstallation | Le programme et ses raccourcis sont retirés ; conservation des réglages expliquée. | À faire |
| Micro USB et micro-casque | Détection, sélection et niveau audio corrects. | À faire |
| Micro analogique/interface audio si disponible | Détection du périphérique Windows, sans promettre l'identification du modèle. | À faire |
| Autorisations micro | Refus ou retrait de permission géré sans blocage. | À faire |
| Changement/déconnexion du périphérique | Erreur claire et reprise contrôlée, sans diffusion inattendue. | À faire |
| OBS WebSocket local | Connexion avec mot de passe, échec explicite si incorrect, sauvegarde puis restauration des filtres. | À faire |
| Voice FX | Effets et retour à la voix naturelle ; sortie choisie et niveau audio adaptés. | À faire |
| Sound Alerts | Lecture/arrêt, volume, import d'un fichier personnel autorisé et gestion des erreurs. | À faire |
| Audio virtuel déjà installé | Routage vers le périphérique choisi ; pas d'installation silencieuse de pilote tiers. | À faire |
| Stream Deck | Commandes, authentification locale et réassignation sur appareil physique si disponible. | À faire |
| Profils | Sauvegarde/import/export, migration et données locales. | À faire |
| Confidentialité | Vérifier les connexions externes ; information à l'installation et possibilité de désactiver les fonctions concernées si exigée par SignPath. | À faire |
| Mise à jour bêta non configurée | Pas de téléchargement automatique. | À faire |
| Mise à jour signée (après approbation) | Version/publisher attendus, confirmation avant installation, intégrité, rejet des signatures étrangères ou des fichiers altérés. | À faire |
| Signatures finales (après approbation) | Vérifier l'installateur, l'exécutable installé et le périmètre du désinstallateur convenu avec SignPath. | À faire |

## Distribution et communauté

- [ ] Décider avec SignPath ou le responsable du projet d'un moyen légitime de distribuer une première version sûre et vérifiable. Les artefacts nommés NOT-FOR-PUBLICATION ne sont pas des releases ; ne pas contourner les avertissements Windows.
- [ ] Rédiger des notes de version exactes, inclure guides d'installation/désinstallation, limites et confidentialité.
- [ ] Tester sur plusieurs configurations si possible et demander des retours volontaires ; ne pas recueillir de données privées ou d'audio sans consentement.
- [ ] Présenter le projet de façon transparente dans les communautés qui autorisent l'autopromotion ; ne pas acheter d'étoiles, utiliser de faux comptes, inventer des téléchargements ou solliciter artificiellement des évaluations.
- [ ] Documenter des preuves authentiques : versions et dates, téléchargements disponibles, tickets de retours, contributions ou références indépendantes. SignPath ne publie pas de seuil minimal universel d'étoiles.
- [ ] Soumettre la candidature uniquement après décision explicite du mainteneur habilité. Une signature n'est jamais garantie.

## Suivi d'un test

- Commit / version :
- Date :
- Windows / version OBS :
- Matériel (modèle seulement si utile, aucun identifiant unique) :
- Étapes effectuées :
- Résultat observé :
- Défaut ou ticket associé :
