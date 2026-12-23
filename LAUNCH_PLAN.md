# Plan de lancement public — préparation uniquement

État de référence : 23 décembre 2026, sources 2.0.0-beta.2. Ce document ne constitue pas une annonce de disponibilité, une certification ni une demande de signature.

## 1. Ce qui existe déjà

- Dépôt public MIT, [documentation](README.md), [confidentialité](PRIVACY.md) et [politique de signature en préparation](CODE_SIGNING.md).
- [Inventaire npm](LICENSE_AUDIT.md) et CI Windows fonctionnelle ; le rapport de [test utilisateur externe 001](USER_TEST_001.md) mentionne un usage en direct de 3 à 4 heures sous Windows 10 avec un micro-casque Razer, sans bug signalé. Version précise non confirmée.
- Aucun installateur signé attesté ; configuration de mise à jour et de publication vide. Les artefacts de CI non destinés à la publication ne sont pas distribuables.

## 2. Choisir la distribution sans contourner les protections

| Option | Utilité actuelle | Limites / décision requise |
| --- | --- | --- |
| Dépôt source public | Montrer le projet, documentation, code, contributions et retours de lecteurs/développeurs. | Déjà accessible. Ne pas le présenter comme un installateur ni comme la preuve d'une version binaire distribuée. |
| Avant-première des sources (GitHub Release source uniquement) | Identifier un instantané relu, avec notes et limites, après validation du responsable. | Ne pas joindre d'EXE non attesté. Une publication de sources ne garantit pas de remplir le critère de distribution du binaire exigé par SignPath. |
| Microsoft Store | Route potentielle de distribution initiale après vérification du package, inscription par un responsable habilité et certification. | Aucun package Store certifié n'est attesté ; identité éditeur, exigences du Store, test réel et coût éventuel restent à confirmer. Ne pas promettre l'acceptation. |
| Installateur signé hors Store | Route souhaitée pour les téléchargements GitHub et mises à jour signées. | Nécessite un service de signature légitime et un éditeur habilité, approbation et contrôles du produit. Aucun certificat ni souscription actuellement validé. |

**Recommandation immédiate :** conserver le dépôt source public, inviter des retours volontaires sur la documentation et les usages déjà testés, et demander une clarification à SignPath sur la forme initiale de distribution acceptée. En parallèle, examiner la voie Store avec le mainteneur habilité. Ne pas contourner SmartScreen, Defender ou les règles d'inscription ; ne pas partager d'artefact NOT-FOR-PUBLICATION.

Références : [conditions SignPath](https://signpath.org/terms), [réputation SmartScreen](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation), [gestion des releases GitHub](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository).

## 3. Checklist de décision avant toute publication binaire

- [ ] Déterminer le canal autorisé et l'éditeur responsable (avec un adulte responsable si nécessaire), sans inscription, paiement ou envoi de justificatif par un assistant.
- [ ] Fixer le numéro de version et le commit exact réellement testés ; ne pas annoncer une version stable en avance.
- [ ] Confirmer les droits sur les ressources et vérifier licences/notices et SBOM du package réel.
- [ ] Tester sur Windows, OBS, microphone USB/micro-casque, routage, désinstallation et confidentialité via [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md).
- [ ] Vérifier signatures Authenticode, identité de l'éditeur, périmètre des binaires et intégrité des fichiers définitifs pour le canal retenu. Une signature seule ne garantit pas une bonne réputation SmartScreen hors Store.
- [ ] Vérifier le processus de mise à jour signé si activé ; une version bêta non configurée ne doit pas télécharger automatiquement.
- [ ] Rédiger les notes de version à partir de [RELEASE_NOTES_DRAFT.md](RELEASE_NOTES_DRAFT.md), confirmer les limites, le lien officiel, les instructions de désinstallation et les coordonnées publiques.
- [ ] Approbation explicite du mainteneur avant publication ou annonce. Aucune soumission, inscription ou publication n'est effectuée par ce plan.

## 4. Collecter des retours fiables

Les formulaires de tickets GitHub proposés dans `.github/ISSUE_TEMPLATE` permettent de distinguer retour d'expérience, anomalie reproductible et suggestion. Ils deviennent disponibles après fusion sur la branche principale. Voir aussi [CONTRIBUTING.md](CONTRIBUTING.md).

- Inviter uniquement des personnes volontaires ; préciser si seule la documentation/le code est disponible et ne pas proposer d'exécuter un installateur non vérifié.
- Collecter la version exacte, OS (sans numéro de série), type/modèle de micro si utile, version OBS, durée approximative, fonctions testées, résultats et limites. Pas d'enregistrement audio privé, d'identifiant ou de donnée personnelle ; les tickets publics sont visibles par tous.
- Documenter les retours existants avec l'accord des personnes, en distinguant déclarations et essais reproductibles. Ne pas extrapoler à toutes les configurations à partir d'un cas.
- Trier les anomalies par reproductibilité et impact : perte de données/risque de confidentialité à traiter via un canal privé autorisé ; dysfonctionnement bloquant ; fonction dégradée ; amélioration. Ne pas demander de publier de secrets.
- Mettre à jour la documentation à partir de faits et de tests validés.

## 5. Calendrier indicatif (sans promesse de dates)

| Période depuis validation du plan | Action | Critère de réussite |
| --- | --- | --- |
| Jour 1–3 | Vérifier les tests locaux et le rapport externe ; ouvrir les formulaires après accord de fusion. | Documentation claire et retours correctement attribués. |
| Semaine 1 | Partager le lien du dépôt dans les communautés qui l'autorisent, uniquement avec modération et accord. | Premiers retours utilisables, sans objectif artificiel d'étoiles. |
| Semaine 2 | Reproduire les problèmes et confirmer les versions ; poursuivre choix du canal signé. | Tickets triés et décisions documentées. |
| Ensuite | Après validation de la voie de distribution et des critères ci-dessus, préparer la release réelle et l'annonce. | Version réellement testée, artefacts vérifiés et accord de publication. |
| Après diffusion effective | Rassembler des liens de releases, tickets/contributions pertinents, téléchargements réels si disponibles, références et historique d'entretien. | Dossier de candidature exact, sans seuil de popularité inventé. |

Aucun calendrier ne garantit une acceptation SignPath. [Messages à adapter](COMMUNITY_LAUNCH.md) uniquement après validation ; aucun envoi automatique.

## Mise à jour du 23 décembre 2026

Le site public existant a été révisé et l'ancienne route du binaire bêta non signé retirée. Consulter [SITE_AUDIT.md](SITE_AUDIT.md). Les [tutoriels](TUTORIALS.md), la [FAQ](FAQ.md) et les [communautés sélectionnées](COMMUNITY_RESEARCH.md) sont prêts. Cette mise à jour documentaire ne constitue pas un lancement binaire ni une preuve de téléchargement.
