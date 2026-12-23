# Code signing policy — Politique de signature

## État / Status

Microphone Studio Ultimate is an independent open-source project. Its source is public under the MIT license. No SignPath Foundation certificate has been confirmed for this project and no approved signed release is currently documented. This policy is a draft for maintainer review; it does not claim sponsorship or approval by SignPath.

Microphone Studio Ultimate est un projet open source indépendant. Son code source est public sous licence MIT. Cette politique est en préparation : aucune approbation ni signature SignPath n'est revendiquée.

## Responsibilities / Responsabilités

- Repository owner / propriétaire du dépôt : [simulateurtoken](https://github.com/simulateurtoken), selon le dépôt public.
- Authors and reviewers / auteurs et relecteurs : liste et responsabilités à confirmer par le mainteneur responsable avant de demander une signature. Les contributions de personnes non autorisées à modifier directement les sources doivent être revues.
- Approvers / approbateurs : à désigner et valider avant activation du service. Aucune approbation de signature sans intervention humaine.
- Tous les membres concernés devront utiliser l'authentification multifacteur sur GitHub et SignPath. Les identifiants, secrets et documents personnels ne doivent jamais être ajoutés au dépôt.

## Signing process / Processus

- Build the intended release from reviewed public source using GitHub-hosted CI; validate tests, dependency audits, and artifact provenance.
- Sign only the project's eligible binaries, subject to SignPath approval. Review the upstream libraries and installer/uninstaller scope separately.
- Require explicit release approval, verify the expected Authenticode publisher and final hashes, and publish only verified release artifacts. Do not modify or relabel artifacts after signing.
- Conserver les protections Windows et refuser les mises à jour dont la signature ou l'intégrité ne correspond pas à la configuration attendue.
- If the project is accepted, publish the required acknowledgement of SignPath.io and SignPath Foundation, and the confirmed author/reviewer/approver roles on the homepage and release pages. Do not display this acknowledgement as a fact before acceptance.

## Privacy and system changes / Confidentialité et modifications du système

See [Privacy Policy](PRIVACY.md), [Security Policy](SECURITY.md) and [publication checks](RELEASE_CHECKLIST.md). Microphone processing is described as local. Future configured update checks contact GitHub; validate the applicable notice and controls during installation before release. Separately installed audio devices and other software have their own policies.

Avant une publication, vérifier les avertissements concernant les changements de configuration, le consentement applicable aux connexions externes et la possibilité de désinstaller le logiciel. Ne pas prétendre avoir testé les comportements réels avant leur validation.

## References

- [SignPath Foundation requirements](https://signpath.org/terms)
- [SignPath GitHub integration](https://docs.signpath.io/trusted-build-systems/github)
- [Application preparation](SIGNPATH.md)
