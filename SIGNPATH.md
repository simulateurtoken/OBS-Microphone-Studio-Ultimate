# Distribution gratuite open source — préparation SignPath

## État
Le dépôt [simulateurtoken/OBS-Microphone-Studio-Ultimate](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate) est public ; le code original est déclaré sous MIT et la version source est 2.0.0-beta.2. Au 23 décembre 2026, aucune GitHub Release n'est observée et aucun installateur signé n'est attesté. La compilation Windows du 22 décembre a réussi ; les artefacts bêta de CI ne sont pas destinés à la publication. Le dossier de signature est en préparation, sans approbation confirmée.

SignPath Foundation propose des certificats aux projets open source admissibles.
La candidature nécessite notamment une licence OSI, un dépôt public, une
version déjà diffusée, une documentation et une maintenance effective. La
fondation est l'éditeur de signature. Voir :
- https://signpath.org/terms
- https://docs.signpath.io/trusted-build-systems/github
- https://learn.microsoft.com/fr-fr/windows/apps/package-and-deploy/smartscreen-reputation

L'acceptation et la réputation SmartScreen ne sont pas garanties. Un mainteneur
habilité (avec un adulte responsable si nécessaire) doit gérer les comptes,
les conditions, l'accès et les approbations. Ne transmettre aucun secret
ni document d'identité à l'assistant, et ne contourner aucune protection Windows.

## Avant la candidature
1. Examiner LICENSE, THIRD_PARTY.md et [LICENSE_AUDIT.md](LICENSE_AUDIT.md) et confirmer les droits sur les sources,
   les ressources et les composants tiers. Vérifier la compatibilité des
   licences et les marques ; publier les notices et le SBOM.
2. Le dépôt public est créé. Vérifier la protection de main, la revue des contributions, l'authentification multifacteur et les contrôles CI avec le mainteneur. Compléter les tests physiques dans [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md). Ne pas ajouter de secrets ni de données locales au dépôt.
3. Vérifier les alertes npm résiduelles et régler les problèmes de compilation
   avant distribution. Ne pas utiliser les artefacts non signés pour contourner
   les avertissements. Le mainteneur devra convenir avec SignPath d'une version
   publique initiale acceptable ; ne pas présenter cette bêta comme certifiée.
4. Vérifier la [politique de signature](CODE_SIGNING.md) et les contrôles de confidentialité, activer les rapports de sécurité privés si possible, établir un processus de maintenance
   et remplir le formulaire de candidature depuis https://signpath.org/.
   Présenter le code et la page de téléchargement, documenter la confidentialité.
   Aucun rôle ou historique de maintenance fictif.

## Après approbation
Le modèle .github/workflows/signpath-release.yml est à configurer avec
SignPath. Il ne fonctionne pas avant l'obtention des données réelles. Deux
configurations d'artefacts sont nécessaires : signature Authenticode de
l'exécutable principal, puis signature Authenticode de l'installateur NSIS.
Faire valider ces configurations par SignPath (dont les composants amont,
l'éventuel désinstallateur et le périmètre de signature). Ne pas supposer que
la signature de l'EXE externe signe tous les binaires embarqués.

Configurer l'environnement GitHub protégé signpath-release, avec approbation
humaine et restrictions de branche ; le secret SIGNPATH_API_TOKEN uniquement
dans cet environnement ; les variables SIGNPATH_ORGANIZATION_ID,
SIGNPATH_PROJECT_SLUG, SIGNPATH_SIGNING_POLICY_SLUG,
SIGNPATH_APP_ARTIFACT_CONFIG et SIGNPATH_INSTALLER_ARTIFACT_CONFIG selon
les paramètres attribués. Ne jamais les ajouter aux sources. Avant production,
faire vérifier/épingler les actions tierces à des SHA de commits validés.
Renseigner release-config.json avec le véritable propriétaire et dépôt
GitHub, ainsi que le sujet complet exact du certificat Authenticode attribué
(obtenu via SignPath, pas un exemple fictif). Faire évoluer package.json et
package-lock.json ensemble vers une vraie version stable. Le workflow refuse
le dépôt, le sujet ou la version incomplets.

Le workflow ne publie rien automatiquement. Il prépare successivement les
binaires à signer, contrôle les signatures Windows et le sujet, puis produit
un candidat signé, un SBOM, SHA256SUMS.txt et latest.yml (JSON compatible YAML)
calculés uniquement sur les octets définitifs de l'installateur. Les anciens
blockmaps ne doivent jamais être réutilisés après signature. Le téléchargement
complet est imposé ; le programme vérifie la signature Authenticode, y compris
après récupération et avant installation. Toute erreur bloque l'installation.
Le canal bêta non configuré ne tente aucune mise à jour.

Après vérification sur Windows et consentement SignPath : tester installation,
désinstallation, migration de profils, OBS, capture audio, Voice FX, soundboard,
Stream Deck et mise à jour entre deux versions stables, ainsi que le rejet
de signatures étrangères/invalides et la résistance aux fichiers altérés.
Vérifier également la signature de l'application installée. Une fois tout validé,
publier manuellement une GitHub Release stable (tag vVERSION) avec le dossier
release/ produit par le workflow. Mettre ensuite le bouton du site sur le lien
HTTPS GitHub de cet EXE. Ne jamais télécharger ou installer via un lien non
validé, ne jamais qualifier un fichier de signé avant la vérification.
Le modèle antérieur de compilation avec certificat personnel n'est pas le
flux SignPath ; l'autoupdater actuel requiert le fichier JSON app-update.yml
généré par signpath-build.cjs. Les anciennes bêtas ne se mettent pas à jour
automatiquement.

## Brouillon de candidature (à compléter par le mainteneur)
Projet : Microphone Studio Ultimate (indépendant d'OBS Project et d'Elgato).
Objet : assistant Windows pour le réglage de microphones dans OBS, diagnostic
et effets audio locaux, soundboard, profils, commandes Stream Deck locales.
Licence proposée : MIT pour les sources originales.
Dépôt public : https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate
Page officielle : [à compléter après mise en ligne publique]
Historique de versions : aucune Release GitHub observée au 23 décembre 2026 ; compléter avec les liens vers les versions réellement distribuées. Ne pas soumettre ce brouillon comme dossier complet.
Mainteneur et rôle : [identité/compte réel du responsable]
Politique de sécurité : SECURITY.md
Politique de confidentialité : PRIVACY.md
Politique de signature (brouillon) : CODE_SIGNING.md
Inventaire des licences et vérifications : LICENSE_AUDIT.md et RELEASE_CHECKLIST.md
CI Windows : https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/actions/runs/51046160089
Décrire les tests et limites sans prétendre à une certification inexistante.

## Mise à jour du site et suivi de la candidature — 23 décembre 2026

Voir [SIGNPATH_EVIDENCE.md](SIGNPATH_EVIDENCE.md) pour l'état des preuves, [SITE_AUDIT.md](SITE_AUDIT.md) pour la correction du site public, et [COMMUNITY_RESEARCH.md](COMMUNITY_RESEARCH.md) pour les pistes de retours autorisés. Le site présente le projet et a retiré l'ancien accès au binaire bêta non signé. Il ne prouve pas une distribution binaire conforme. La clarification sur une première version certifiée Store a été envoyée ; aucune approbation n'est attestée.
