# Dossier SignPath — état de référence du 23 décembre 2026

Ce document complète [SIGNPATH.md](SIGNPATH.md). Il prépare une candidature, sans la soumettre et sans présumer l'acceptation.

| Critère | Éléments disponibles | Reste à vérifier |
| --- | --- | --- |
| Code public et licence | Dépôt public MIT ; [inventaire des 288 entrées npm](LICENSE_AUDIT.md). | Licences et provenance des composants et binaires effectivement redistribués ; notices/SBOM du package réel. |
| Maintenance et documentation | Branche principale, README bilingue, FAQ, tutoriels, guide de contribution et formulaires. | Maintenir à jour, corriger les défauts, relire les responsabilités. |
| Compilation vérifiable | [GitHub Actions](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/actions) ; contrôles Windows précédents réussis. | Workflow SignPath complet non exécuté avec un certificat confirmé ; vérification de l'exécutable, de l'installateur et du périmètre du désinstallateur. |
| Transparence et sécurité | [Confidentialité](PRIVACY.md), [sécurité](SECURITY.md), [politique de signature en préparation](CODE_SIGNING.md) et [audit site](SITE_AUDIT.md). | Contrôler les avertissements système, choix de confidentialité, désinstallation, MFA, approbateurs et protections de branche. |
| Distribution | Site de présentation public, ancien accès à une bêta non signée retiré ; 0 Release GitHub observée lors du contrôle. | Aucune version Windows signée et vérifiée attestée. Clarifier la voie de distribution initiale autorisée. La visibilité du site ne remplace pas une release distribuée. |
| Réputation | [Retour utilisateur externe 001](USER_TEST_001.md) relayé : 3–4 h sous Windows 10, version inconnue, aucun bug signalé. | 0 étoile et 0 fork observés lors du contrôle ; recueillir des retours volontaires, contributions et références authentiques. Pas de seuil officiel universel. |

## Échanges avec SignPath

Une première réponse du support a rappelé les conditions de réputation, distribution, licence et CI. Le 23 décembre, le mainteneur a envoyé une demande de clarification concernant la possibilité d'une première distribution certifiée via le Microsoft Store ; aucune réponse à cette clarification n'a été observée lors du contrôle effectué à cette date. Ne pas présenter cette démarche comme une approbation ou une candidature déposée. Aucun contenu privé ni coordonnée personnelle n'est publié ici.

## Prochaines décisions

1. Confirmer les tests physiques restants via [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md), pour une version et un commit identifiés.
2. Confirmer les notices, le SBOM, l'intégrité, le responsable et les critères de distribution avec le mainteneur habilité.
3. Développer une communauté authentique et documenter les preuves datées via [COMMUNITY_RESEARCH.md](COMMUNITY_RESEARCH.md).
4. Attendre la clarification officielle et choisir la distribution sécurisée. Ne pas publier d'installateur non vérifié ou contourner les protections.
5. Compléter le dossier, puis déposer la candidature uniquement après décision explicite. Aucun certificat, abonnement ou approbation n'est revendiqué.

Référence officielle : [SignPath Foundation — conditions](https://signpath.org/terms).
