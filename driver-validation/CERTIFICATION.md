# Microphone Studio Ultimate 2.1 — dossier technique de pré-certification

**Statut : candidat compilé, non signé, non certifié, non distribuable.**
Dossier interne à transmettre à un laboratoire Windows et un éditeur habilité.
Il ne s'agit pas d'une demande déposée auprès de Microsoft, d'un certificat,
d'une autorisation d'installation ou d'une déclaration de conformité.

## 1. Identification et provenance

- Produit : Microphone Studio Ultimate 2.1, canal bureau indépendant du MSIX 2.0.
- Cible initiale : Windows 11 x64, build 22000+ côté INF. Ceci n'établit pas à lui
  seul une compatibilité de toutes les versions. Pas de revendication Windows 10,
  Arm64, Xbox ni Windows Server.
- Pilote : adaptation WDM/PortCls WaveRT de Microsoft SimpleAudioSample,
  révision `bc620750290b6bd463a8168ade5e54255ab9cac7`, licence MS-PL.
  Conserver intégralement les notices et respecter les conditions de redistribution.
- Identifiant matériel : `ROOT\OMSVirtualAudio`; service : `OmsAudio`.
- Endpoints attendus : Microphone Studio Virtual Audio Input (rendu) et Microphone
  Studio Virtual Mic (capture). Format natif PCM16, 48 kHz, stéréo.
- Le pilote ne crée pas de fichier audio, ne contient pas de service de collecte
  audio réseau prévu, ne capture pas directement un microphone physique.
- La route applicative nécessite un choix explicite de la source physique :
  l'utilisateur choisit le microphone virtuel dans son logiciel tiers.
- Aucun changement des protections Windows ni des périphériques par défaut
  n'est demandé par l'installateur. Aucun raccourci par défaut.

## 2. Preuves disponibles au 21/12/2026

| Contrôle | Statut | Preuve |
|---|---|---|
| Compilation WDK Release x64 | Réussie | [Actions 50809011475](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/actions/runs/50809011475), commit a10494b4307209098081a30ad6d4d93b2d81f298 |
| Génération du CAT Inf2Cat | Réussie ; 0 erreur, 0 avertissement | même exécution, job 156801999683 |
| InfVerif /w | Code de sortie 0 | même exécution |
| PCM16 : ordre, débordement, silence, remise à zéro, isolation, 9 970 000 trames | Réussis | [Actions 50808857765](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/actions/runs/50808857765), job ring |
| Compilation du lanceur, du setup, du diagnostic WASAPI | Réussie ; sans paquet de production | même exécution, job wrapper |
| Vérification des refus sans paquet / sans consentement | Réussie, tests non intrusifs | même exécution |
| Exécution d'un pilote installé | Non réalisée | laboratoire requis |
| HLK / certification / signature de production | Non réalisés | éditeur et laboratoire requis |

Outils : SDK/WDK NuGet 10.0.28000.3231, MSBuild x64, runner Windows
`windows-2025-vs2026`. Les fichiers sont générés sur un runner temporaire ;
aucun binaire pilote n'a été publié ni conservé comme artefact de téléchargement.
Empreintes du build de preuve uniquement :
- OmsAudio.sys : `8818848D1911CB923EA11E3D07B0BB8E2D0879D07B06436FBD5166B8D83DF5BC`
- omsaudio.cat : `14C4FFED44C6F30C0372F2DD02EBD5EECB7CA5BA2F86A4DBF753B79445BD41F1`

Ne jamais utiliser ces empreintes pour approuver un paquet ultérieur : elles
ne sont pas les empreintes des fichiers signés. Un build de soumission distinct
sera nécessaire avec son propre manifeste et la validation de son éditeur.

## 3. Protocole de validation interne (laboratoire uniquement)

Aucun essai noyau sur le PC principal. Un laboratoire qualifié doit disposer
d'une machine dédiée réinitialisable, d'une procédure de reprise et d'un paquet
autorisé à être chargé selon les politiques Microsoft. Les contrôles de diffusion
finale doivent conserver Secure Boot et l'intégrité de la mémoire activés ;
si une condition de test officielle nécessite une configuration spéciale,
le laboratoire traite ce point dans son environnement isolé, jamais sur le
PC d'un utilisateur. Pas de contournement de signature.

Les seuils ci-dessous sont **objectifs internes proposés**, pas des critères
HLK ni des performances déjà mesurées. Ils devront être confirmés ou révisés
avant la campagne, avec justification écrite.

| ID | Essai | Critère d'acceptation interne |
|---|---|---|
| LAB-01 | Installation propre, puis redémarrage | Un root OMS sain et exactement un endpoint de chaque direction ; aucun défaut PnP, aucune modification des périphériques physiques par défaut |
| LAB-02 | Identité et sécurité du paquet | Signature Microsoft adaptée à la distribution, empreintes approuvées, couverture du SYS et INF par CAT ; correspondance du paquet embarqué |
| LAB-03 | Inventaire HVCI et Secure Boot | Les deux activés, pilote sain ; aucun résultat inconnu accepté |
| LAB-04 | Passage audio synthétique WASAPI | AudioProbe réussi ; vérifier identité, canaux, niveaux et silence ; aucune entrée physique utilisée par le probe |
| LAB-05 | Formats et canaux | PCM16 stéréo 48 kHz correctement routé ; canaux distincts ; formats non compatibles refusés explicitement ou convertis par le moteur audio partagé |
| LAB-06 | Latence et continuité | Mesurer via signal synthétique corrélé, 100 événements min., p50/p95/max et taux de pertes ; objectif p95 <= 100 ms pour le câble seul (pas Voice FX), test continu 30 min sans rupture audible ni plantage |
| LAB-07 | Arrêt, silence, confidentialité | 50 cycles marche/arrêt, fermeture/reprise, silence hors session ; aucun échantillon de session précédente, aucune capture physique implicite ; confirmer blocage de contenu protégé avec un scénario autorisé |
| LAB-08 | Flux concurrents et charge | Plusieurs clients partagés, changement de périphérique, usage OBS/Discord simultané et charge CPU ; pas de mélange parasite, blocage ou fuite ; comportement exclusif documenté |
| LAB-09 | PnP et alimentation | 20 cycles veille/reprise et redémarrage ; fermeture concurrente et retrait de périphérique sur banc dédié ; aucune erreur noyau, état récupéré ou échec explicite |
| LAB-10 | Application | Voice FX, retour voix naturelle, soundboard et profils ; tests locaux/consentis avec OBS et Discord ; aucun raccourci global par défaut, pas de sortie sur haut-parleurs non sélectionnés |
| LAB-11 | Mise à jour, échec et désinstallation | Installation répétée, refus de package altéré, annulation et échec du second setup ; retrait exact du root et du paquet si inutilisé, aucun périphérique tiers retiré ; aucun redémarrage forcé ; rapport si retrait partiel |
| LAB-12 | Revue noyau et exigences officielles | Revue des verrous, IRQL, accès mémoire, cycle de vie, DRM, retrait surprise ; rapports du laboratoire, tests HVCI et playlist HLK officielle applicable tous acceptés, résultat Microsoft authentique |
| LAB-13 | Installateur final signé | Vérifications cryptographiques du setup application, setup pilote et EXE unique ; installation/désinstallation sur Windows propre avec protections actives et retour au fonctionnement normal |
| LAB-14 | Régression de distribution | Windows 11 x64 versions déclarées testées, mise à jour par canal correct, version 2.0 non écrasée ; vérification du téléchargement direct et des signatures avant publication |

Effectuer les tests audio sur données synthétiques ou voix locale consentie.
Ne collecter ni enregistrements vocaux, ni secrets, ni identifiants de machine
dans le dossier public. En cas de plantage, incident de sécurité, ambiguïté
d'identité ou perte audio : arrêter la campagne, conserver les preuves dans
l'espace privé du laboratoire, corriger puis répéter les tests affectés.

## 4. Collecte et rapport

- `collect-lab-evidence.ps1` est une collecte en lecture seule du statut des
  protections et des périphériques OMS. Aucune capture, modification système,
  installation ni connexion réseau. Les valeurs inconnues ne passent pas.
  Les correspondances de noms ne prouvent pas la parenté des endpoints.
- `AudioProbe` mesure un signal synthétique sur le vrai pilote déjà autorisé
  et installé, uniquement sur les endpoints OMS non ambigus. Il ne prouve
  ni la latence ni la conformité des canaux à lui seul.
- `lab-results.template.json` est un registre vierge. Le laboratoire doit
  fournir versions, empreintes finales, résultats, preuves et relecture pour
  chaque ID. Aucun PASS n'est prérempli pour les essais non réalisés.
- `check-lab-report.py` contrôle la complétude structurelle du rapport, pas la
  véracité des résultats. Il bloque un dossier vierge ou incomplet, et un dossier
  complet reste soumis à la revue humaine et à la vérification cryptographique.
- La qualification HLK requiert le kit et la playlist officielle correspondant
  à la version et à la cible détectée. Les tests audio applicables, Device
  Fundamentals, PnP, gestion de l'alimentation et HVCI sont à confirmer par
  le laboratoire. Les prérequis matériels varient selon chaque test ; ceux
  concernant de vrais ports audio physiques ne sont pas automatiquement
  applicables à un câble purement virtuel. Ne pas modifier la playlist officielle.
- L'éditeur éligible prend en charge les démarches contractuelles, la signature
  et le dossier officiel. Aucun certificat, compte ou identifiant n'est demandé
  ici. Une signature d'attestation seule n'est pas une certification HLK.

## 5. Conditions de publication : toutes obligatoires

1. Revue technique indépendante et LAB-01 à LAB-14 réussis, ou écarts traités
   de façon formellement acceptée par le laboratoire/éditeur sans amoindrir
   la sécurité.
2. Rapport officiel HLK et approbation de l'éditeur ; signature Microsoft
   appropriée, preuve d'intégrité et d'identité du package.
3. Vérifier de nouveau le paquet signé avec `verify-package.ps1` et le manifeste
   d'empreintes réelles approuvé. Signer et valider les installateurs séparés
   puis l'EXE unique. Ne pas modifier ni reconditionner les fichiers du pilote
   après leur signature.
4. Approbation finale du mainteneur habilité. Ne rien publier en cas de critère
   absent, inconnu ou échoué. Ne pas distribuer les binaires de laboratoire.

## Références Microsoft à remettre au laboratoire

- https://learn.microsoft.com/en-us/windows-hardware/test/hlk/getstarted/windows-hlk-prerequisites
- https://learn.microsoft.com/en-us/windows-hardware/test/hlk/testref/audio-device-testing-prerequisites
- https://learn.microsoft.com/en-us/windows-hardware/test/hlk/getstarted/step-6-select-and-run-tests
- https://learn.microsoft.com/en-us/windows-hardware/test/hlk/testref/driver-compatibility-with-device-guard
- https://learn.microsoft.com/en-us/windows-hardware/drivers/dashboard/driver-signing-offerings
- https://learn.microsoft.com/en-us/windows-hardware/drivers/dashboard/code-signing-reqs
