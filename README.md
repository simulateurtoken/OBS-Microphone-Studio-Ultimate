<div align="center">

<img src="docs/media/banner.webp" alt="Microphone Studio Ultimate — open source Windows audio tools, illustration de marque" width="100%">

# Microphone Studio Ultimate

**Réglez votre microphone. Personnalisez votre voix. Retrouvez vos réglages.**  
**Set up your microphone. Shape your voice. Save your settings.**

Assistant audio Windows gratuit et open source, conçu pour les utilisateurs d'OBS Studio.

[![MIT License](https://img.shields.io/badge/license-MIT-7CB342)](LICENSE)
[![Windows x64](https://img.shields.io/badge/platform-Windows%20x64-2271B1)](#compatibilité--compatibility)
[![Source version](https://img.shields.io/badge/source-2.0.0--beta.3-F1B84A)](package.json)
[![Windows CI](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/actions/workflows/ci.yml)

[Site officiel / Website](https://oms-ultimate-public-edition.roanbag32.chatgpt.site) · [Français](#français) · [English](#english) · [Documentation](#documentation) · [Retours / Feedback](#communauté--community)

</div>

> **État de distribution / Distribution status** — Le code source est public. La distribution d'un installateur Windows signé est en préparation : aucune Release GitHub signée et vérifiée n'est actuellement attestée. Public source code is available; a verified signed Windows installer is not yet available. La CI bêta.3 vérifie la compilation sans téléverser le binaire non signé. Les anciens artefacts CI `NOT-FOR-PUBLICATION` ne sont pas destinés à la distribution.

## Français

### Un espace audio pour OBS

Microphone Studio Ultimate regroupe la configuration du microphone, le traitement audio et les outils de streaming dans une application de bureau indépendante. Son objectif est de rendre les réglages plus simples et reproductibles, sans prétendre remplacer une écoute ou une calibration professionnelle.

| Fonctionnalité | Ce qu'elle permet |
| --- | --- |
| **Assistant microphone** | Rechercher un modèle, sélectionner une entrée détectée et obtenir des réglages de départ personnalisables. |
| **Analyse et diagnostic** | Observer le signal, le spectre et les niveaux, estimer le bruit de fond et ajuster les seuils. |
| **Connexion OBS** | Se connecter localement via OBS WebSocket ; configurer les filtres standards compatibles, notamment noise gate, compresseur, limiteur et suppression du bruit. |
| **Voice FX** | Modifier la tonalité et appliquer des effets vocaux locaux ; choisir le périphérique de sortie. |
| **Sound Alerts** | Jouer 30 effets synthétisés originaux, importer des sons personnels et régler leur volume individuel. |
| **Profils et Stream Deck** | Conserver des réglages locaux, importer/exporter des profils et utiliser le plugin Stream Deck fourni (validation matérielle restante). |

### Prise en main

1. **Sélectionner** le microphone reconnu par Windows et configurer la sortie audio.
2. **Analyser** le signal dans l'assistant, en faisant la calibration dans un environnement calme.
3. **Connecter OBS** localement, si nécessaire, et tester les filtres proposés sur un enregistrement avant diffusion.
4. **Personnaliser** la voix, les sons et les profils selon ses besoins.

Pour transmettre les effets vocaux à OBS ou à une autre application, un périphérique audio virtuel compatible installé séparément peut être requis. L'application n'inclut pas de pilote audio virtuel tiers selon sa documentation. Utiliser un casque et commencer à faible volume.

### Compatibilité / Compatibility

| Composant | État |
| --- | --- |
| Windows 10 / Windows 11 | Cibles Windows x64 ; tests physiques complémentaires nécessaires. |
| Microphones USB, micro-casques et interfaces audio | Les périphériques exposés par Windows peuvent être détectés ; le modèle exact n'est pas toujours identifiable. La compatibilité de tous les modèles n'est pas garantie. |
| OBS Studio | Connexion via OBS WebSocket local. Les filtres compatibles dépendent de la version et des plugins OBS. |
| Stream Deck | Plugin présent dans les sources ; validation sur appareil physique à compléter. |

### Tests et limitations

Le [rapport utilisateur externe 001](USER_TEST_001.md) consigne un retour relayé par le mainteneur : environ 3 à 4 heures de diffusion sous Windows 10 avec un micro-casque Razer, plusieurs effets et tonalités testés, aucun bug signalé. La version utilisée n'est pas confirmée et le témoignage n'est pas vérifié indépendamment.

La CI Windows automatise les tests Node, les audits npm et la compilation. Elle ne prouve pas une compatibilité universelle ou une absence de défauts. Les mesures de niveau ne sont pas des dB SPL calibrés, les profils du catalogue sont indicatifs et les recommandations sont heuristiques, non une IA entraînée. L'égaliseur local n'est pas automatiquement transféré à OBS ; un plugin compatible est nécessaire pour un égaliseur paramétrique. [Consulter les validations et limites restantes](RELEASE_CHECKLIST.md).

### Accès au code et versions

- [Consulter les sources](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate)
- [Consulter les versions GitHub](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/releases) — aucune version signée vérifiée annoncée à ce stade.
- [État des compilations](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/actions)

Le lancement depuis les sources s'adresse aux développeurs qui disposent d'un environnement de développement autorisé et ont relu le code. Ne pas désactiver les protections Windows ou utiliser les artefacts internes pour les contourner.

## English

### Audio tools for OBS

Microphone Studio Ultimate is a free and open-source, independent Windows desktop application that brings microphone setup, local audio processing and streaming utilities together.

| Feature | What it does |
| --- | --- |
| **Microphone assistant** | Find microphone profiles, select a detected input and get adjustable starting settings. |
| **Audio analysis** | View signal levels and spectrum, estimate background noise and help tune thresholds. |
| **OBS connection** | Connect to OBS locally through WebSocket and configure supported standard filters. |
| **Voice FX** | Apply local voice effects, adjust pitch and choose an audio output. |
| **Sound Alerts** | Play 30 original synthesized sounds, import your own audio files and adjust individual volume. |
| **Profiles and Stream Deck** | Save, import and export local profiles; a Stream Deck plugin is included in the source, with physical device testing still pending. |

### Requirements and limitations

Target platform: Windows 10/11 x64. Microphone names and model detection depend on Windows drivers. Universal device compatibility is not guaranteed. Some routing scenarios need a separately installed virtual audio device. Audio settings are estimates, not calibrated acoustic measurements or AI analysis. Filter availability depends on the OBS version and installed plugins. The local equalizer is not automatically applied to OBS.

Windows CI covers automated tests, dependency audits and build steps; further physical testing is required. An [anonymized external report](USER_TEST_001.md) describes a 3–4-hour live session on Windows 10 using a Razer headset, with several voice effects tested and no reported bugs. The exact version is unknown; this report was relayed by the maintainer and is not an independent certification.

A verified signed Windows installer is not yet available. Do not distribute CI artifacts marked NOT-FOR-PUBLICATION or bypass Windows protections.

## Développement / Development

Prerequisites: Node.js 24 and npm, Windows recommended for real audio/OBS tests. Review the sources, dependency lockfile and security policy before running build or development commands.

```bash
git clone https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate.git
cd OBS-Microphone-Studio-Ultimate
npm ci
npm test
npm start
```

Construction et signature / Packaging and signing: see [PUBLICATION.md](PUBLICATION.md) and [SIGNPATH.md](SIGNPATH.md). Local development is not equivalent to a distributable release. Do not publish internal builds.

### Configuration OBS / OBS setup

Dans OBS Studio : **Outils → Paramètres du serveur WebSocket**. Activer le serveur si nécessaire ; utiliser la boucle locale `ws://127.0.0.1:4455` (adapter le port à OBS) et le mot de passe OBS. Ne jamais le publier dans un ticket.

In OBS Studio, open the WebSocket server settings, enable the server if needed, use the local loopback address and your configured password. Never share credentials in issue reports.

## Communauté / Community

Les retours positifs, négatifs et les suggestions sont les bienvenus. Feedback and contributions are welcome, including reports of issues and limitations.

- [Signaler un bug / Report a bug](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/issues/new?template=rapport-bug.md)
- [Partager un retour / Share feedback](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/issues/new?template=retour-utilisateur.md)
- [Suggérer une amélioration / Suggest a feature](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/issues/new?template=suggestion.md)
- [Guide de contribution / Contributing](CONTRIBUTING.md)

Les tickets sont publics : aucune donnée personnelle, audio privé, identifiant ou jeton ne doit y être joint. Issues are public; do not submit private audio, credentials or personal information.

## Documentation

| Document | Objectif / Purpose |
| --- | --- |
| [FAQ.md](FAQ.md) · [TUTORIALS.md](TUTORIALS.md) | Questions fréquentes et tutoriels / FAQ and tutorials |
| [SITE_AUDIT.md](SITE_AUDIT.md) · [SIGNPATH_EVIDENCE.md](SIGNPATH_EVIDENCE.md) | Audit du site et état du dossier / Site audit and signing evidence |
| [COMMUNITY_RESEARCH.md](COMMUNITY_RESEARCH.md) | Communautés et règles / Communities and rules |
| [PRIVACY.md](PRIVACY.md) | Confidentialité / Privacy |
| [SECURITY.md](SECURITY.md) | Signalements de sécurité / Security reporting |
| [CODE_SIGNING.md](CODE_SIGNING.md) | Code signing policy (draft / en préparation) |
| [SIGNPATH.md](SIGNPATH.md) | Dossier de préparation SignPath / Signing preparation |
| [LICENSE_AUDIT.md](LICENSE_AUDIT.md) · [THIRD_PARTY.md](THIRD_PARTY.md) | Inventaire des licences et provenance / License inventory and provenance |
| [PUBLICATION.md](PUBLICATION.md) · [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md) | Construction, tests et validation / Build and validation |
| [TESTS.md](TESTS.md) · [USER_TEST_001.md](USER_TEST_001.md) | Rapports de tests / Test reports |
| [LAUNCH_PLAN.md](LAUNCH_PLAN.md) | Plan de distribution / Distribution plan |
| [HISTORY.md](HISTORY.md) | Présentation et historique antérieurs / Archived project history |

Le traitement du microphone est décrit comme local ; la future recherche de mises à jour peut contacter GitHub une fois configurée. Consultez la politique de confidentialité pour les détails. Microphone processing is described as local; configured future update checks may contact GitHub. See the privacy policy for details.

## Licence / License

Code original sous [licence MIT](LICENSE). Original source code is released under the MIT license. Third-party components retain their own licenses. Microphone Studio Ultimate is independent and is not affiliated with or endorsed by OBS Project or Elgato.

<div align="center">

**Projet open source en développement · Open-source project under active development**

</div>
