# Version 2.1 – audio virtuel et installation unique (préparation)

Statut : expérimental. Le pilote propriétaire n'existe pas encore. Le code détecte un câble compatible déjà installé et simplifie son utilisation. La version Store 2.0.2.0 n'est pas modifiée.

## Objectif
Un seul téléchargement EXE depuis le site, contenant l'application et un pilote propriétaire signé ; installation avec autorisation explicite de l'administrateur. Le microphone virtuel Windows expose deux points de terminaison : **Microphone Studio Virtual Audio Input** (lecture) et **Microphone Studio Virtual Mic** (capture). L'application doit envoyer voix et sons au premier ; Discord/OBS sélectionnent le second une fois. Le nom des périphériques est un contrat prévu, pas une preuve d'existence.

## Étapes indispensables avant distribution
- Développer et tester un pilote audio virtuel x64 à partir d'une architecture WDM/AVStream (SysVAD est un exemple Microsoft, pas un câble prêt à l'emploi). Implémenter un véritable flux lecture→capture, silence en cas d'arrêt, négociation de format et horloge, gestion des erreurs et de la reprise après veille.
- Vérifier les droits de redistribution, effectuer les tests de stabilité et de sécurité sur une machine de laboratoire, et obtenir une signature de pilote validée par Microsoft. Aucun pilote non signé ou non autorisé ne sera distribué. Ne pas désactiver Secure Boot, SmartScreen ou les protections.
- Le futur installateur EXE doit inclure les octets du logiciel et du pilote signés, vérifier les signatures et une empreinte SHA-256 attendue, demander le consentement avant l'installation du pilote, prendre en charge l'annulation, la restauration, le redémarrage si requis et la désinstallation propre. Aucun pilote tiers n'est inclus dans cette branche.
- MSIX ne prend pas en charge les pilotes Windows. L'édition Store reste autonome avec un câble facultatif ; une distribution commune via le Store nécessite une stratégie distincte approuvée par Microsoft. Ne pas annoncer une installation combinée Store jusqu'à validation.
- VB-CABLE reste un câble externe compatible localement, pas un composant redistribuable par défaut. Ne pas joindre son installateur sans autorisation/licence adaptée.

## Test de l'interface
Le bouton Discord / OBS ne lance aucun téléchargement et ne configure pas Discord à la place de l'utilisateur. Il ne choisit que des paires non ambiguës et refuse l'entrée virtuelle comme micro source. Le routage de soundboard est optionnel. Les raccourcis restent sans affectation par défaut. Vérifications unitaires dans tests/virtual-audio.test.cjs ; essais audio réels et pilote restent à faire.

Documentation Microsoft :
https://learn.microsoft.com/en-us/windows/msix/desktop/desktop-to-uwp-prepare
https://learn.microsoft.com/en-us/windows-hardware/drivers/samples/audio-driver-samples
https://learn.microsoft.com/en-us/windows-hardware/drivers/install/driver-signing
