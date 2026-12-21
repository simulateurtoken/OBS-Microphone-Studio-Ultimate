# Microphone Studio Ultimate 2.1 — prototype / non publiable

## Ce qui existe
- `driver-core/`: moteur de transfert PCM float mono 48 kHz, tampon SPSC borné, sans allocation dans le chemin audio, silence en cas de sous-alimentation et refus des trames excédentaires. Tests de débordement, ordre des échantillons, retour à zéro du compteur et 200 000 trames avec deux threads.
- Ce moteur fonctionne en espace utilisateur. Il **ne crée pas de périphérique Windows** et n'est pas un pilote WDM/AVStream. Il faut développer son intégration WDK, les endpoints, la négociation du format, la cadence et la gestion du cycle de vie, puis tester le matériel réel et la latence. La capacité du tampon n'est pas une mesure de latence.
- `bundle/`: code d'un lanceur Windows x64, capable d'embarquer deux installateurs approuvés dans un seul EXE .NET autonome. Il exige les empreintes SHA-256 des fichiers et certificats, vérifie Authenticode avant compilation puis à l'exécution, exige une signature du lanceur, affiche le consentement, et laisse Windows demander l'autorisation administrateur pour le pilote. Pas de téléchargement, ni d'élévation silencieuse, ni de changement des protections. Les deux installateurs ne sont **pas** fournis.
- Les composants installables restent indépendants. Aucun mécanisme de rollback global n'est revendiqué : si le deuxième composant échoue, l'application peut déjà être installée. Les installateurs finaux devront décrire et tester une désinstallation propre et le traitement des codes de sortie, sans redémarrage forcé.
- Le workflow compile un lanceur de laboratoire sans ressources installables et vérifie que le mode de test ne peut lancer aucun composant. Aucun EXE de production ne sera diffusé par ce workflow.

## Prérequis bloquants
1. Un mainteneur habilité doit développer/tester le vrai pilote sous WDK et obtenir la signature Microsoft appropriée pour la diffusion publique. La signature Authenticode de son programme d'installation n'est pas la certification du pilote. Vérifier également les droits de redistribution et relier le programme d'installation aux fichiers SYS/INF/CAT approuvés.
2. Préparer l'installateur de l'application signé avec le véritable certificat de l'éditeur et l'installateur du pilote approuvé, signé et interactif (renvoie 0 si succès, 3010 si redémarrage nécessaire, sans redémarrage forcé).
3. Dans un répertoire privé de préparation, placer app-setup.exe, driver-setup.exe et bundle.json de la forme :
   {"app":{"sha256":"empreinte SHA-256 finale du fichier","certSha256":"empreinte SHA-256 du certificat"},"driver":{"sha256":"empreinte SHA-256 finale du fichier","certSha256":"empreinte SHA-256 du certificat"}}
   Les valeurs doivent être des hexadécimaux de 64 caractères fournis par un mainteneur qui a vérifié la provenance. Aucune valeur fictive n'est acceptée.
4. Sur Windows avec PowerShell 7 et .NET 10, exécuter bundle/build.ps1 avec les chemins PayloadDir et OutputDir. Le résultat est uniquement un candidat non signé. Signer le lanceur via la procédure officielle de l'éditeur; vérifier sa signature, le contenu et tester sur Windows propre avant diffusion. Ne pas désactiver les protections de Windows pour lancer le candidat.
5. Pour cette édition, le téléchargement unique sera proposé depuis le site seulement après validation. MSIX ne prend pas en charge les pilotes : ne pas incorporer le pilote au MSIX du Store. La version 2.0 reste inchangée.

## Références officielles
- https://learn.microsoft.com/en-us/windows-hardware/drivers/samples/audio-driver-samples
- https://learn.microsoft.com/en-us/windows-hardware/drivers/install/driver-signing
- https://learn.microsoft.com/en-us/windows/msix/desktop/desktop-to-uwp-prepare
- https://learn.microsoft.com/en-us/windows/win32/seccrypto/example-c-program--verifying-the-signature-of-a-pe-file

## Mise à jour du chantier
Le transport PCM entier, le wrapper WDK, le diagnostic WASAPI et le contrôle de
catalogue sont décrits dans [driver-validation/README.md](driver-validation/README.md).
Le lancement de build exige maintenant aussi DriverPackageDir, DriverManifest
et SignTool. Aucun pilote installable ou signé n'est encore disponible.
