# Distribution gratuite open source — préparation SignPath

## État
Ce dossier est basé sur 2.0.0-beta.2. Le code original est placé sous MIT dans
cette copie. Ce n'est pas une nouvelle version binaire publiée ; le site privé
sert toujours la bêta précédente, non signée. Aucun dépôt GitHub externe, compte
SignPath ni certificat n'a été créé ou connecté.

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
1. Examiner LICENSE et THIRD_PARTY.md et confirmer les droits sur les sources,
   les ressources et les composants tiers. Vérifier la compatibilité des
   licences et les marques ; publier les notices et le SBOM.
2. Créer un dépôt public GitHub sous le compte du mainteneur, avec une branche
   main protégée (revue des contributions et contrôle CI). Importer ce dossier,
   sans node_modules, exécutables, secrets, données locales ou identifiants.
   Lancer CI sur Windows et compléter les tests physiques de PUBLICATION.md.
3. Vérifier les alertes npm résiduelles et régler les problèmes de compilation
   avant distribution. Ne pas utiliser les artefacts non signés pour contourner
   les avertissements. Le mainteneur devra convenir avec SignPath d'une version
   publique initiale acceptable ; ne pas présenter cette bêta comme certifiée.
4. Activer les rapports de sécurité privés, établir un processus de maintenance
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
Dépôt public : [à compléter après création]
Page officielle : [à compléter après mise en ligne publique]
Historique de versions : [liens vers les vraies releases]
Mainteneur et rôle : [identité/compte réel du responsable]
Politique de sécurité : SECURITY.md
Décrire les tests et limites sans prétendre à une certification inexistante.
