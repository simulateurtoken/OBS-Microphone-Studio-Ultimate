# FAQ — Microphone Studio Ultimate

Documentation en français, état au 23 décembre 2026. La version installable signée n'est pas disponible.

## Le logiciel est-il gratuit et open source ?

Le code original est publié sous MIT. Les composants tiers conservent leurs licences. Le projet est indépendant d'OBS Project et d'Elgato.

## Où télécharger la version Windows ?

La distribution signée est en préparation. Consultez le [suivi des versions GitHub](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/releases). Aucun installateur signé et vérifié n'est proposé sur ce site.

## Windows affiche un avertissement : que faire ?

N'ouvrez pas un fichier bloqué et ne désactivez pas SmartScreen ni l'antivirus. Attendez une distribution vérifiée et consultez la documentation Microsoft ou un responsable de confiance.

## SignPath a-t-il déjà signé le logiciel ?

Non, aucune signature SignPath n'est attestée. Un dossier de préparation est en cours ; l'acceptation et la réputation Windows ne sont pas garanties.

## Windows 10 et 11 sont-ils compatibles ?

Les builds ciblent Windows x64. Les tests matériels restent en cours ; la compatibilité avec toutes les configurations n'est pas garantie.

## Mon micro-casque fonctionne-t-il ?

L'application détecte les entrées exposées par Windows. Un retour utilisateur relayé concerne un micro-casque Razer sous Windows 10 ; cela ne prouve pas une compatibilité universelle.

## Mon microphone n'est pas dans la liste.

Utilisez l'entrée universelle et faites la calibration locale. Le nom détecté dépend du pilote Windows, et le catalogue ne certifie pas les caractéristiques.

## Le logiciel utilise-t-il une IA pour régler ma voix ?

Les réglages proposés reposent sur des heuristiques et des mesures locales ; il ne s'agit pas d'une IA entraînée ni d'une calibration acoustique certifiée.

## Comment connecter OBS ?

Activez le serveur WebSocket dans OBS, vérifiez son port et configurez la connexion locale dans l'application. Gardez le mot de passe privé ; voir le tutoriel 03.

## Pourquoi le son est-il inaudible, double ou en retard ?

Vérifiez les périphériques d'entrée et de sortie, le volume, une éventuelle source OBS doublée et l'écoute au casque. La latence dépend du matériel et du routage, elle n'est pas garantie nulle.

## Ai-je besoin de VB-CABLE ?

Pas pour une simple écoute locale. Pour transmettre une voix traitée à OBS ou à une autre application, un câble virtuel compatible peut être nécessaire. Il est installé séparément et n'est pas fourni par le projet.

## Les Sound Alerts utilisent-ils des sons tiers ?

Les sources actuelles décrivent 30 effets synthétisés originaux et l'import local de sons personnels. L'utilisateur doit disposer des droits sur les sons importés.

## Le plugin Stream Deck fonctionne-t-il partout ?

Le plugin et son pont local sont présents dans les sources, mais leur validation sur matériel physique reste à compléter. Le jeton du pont doit rester secret.

## Où sont stockés mes sons et profils ?

Le traitement audio est décrit comme local et les sons et profils sont stockés sur l'ordinateur. Une future recherche de mises à jour configurée pourra contacter GitHub ; détails dans la [politique de confidentialité](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/blob/main/PRIVACY.md).

## Les mises à jour automatiques sont-elles actives ?

Non pour la configuration bêta actuelle, qui ne dispose pas d'un éditeur signé configuré. Le comportement futur doit être validé avant publication.

## Comment désinstaller le logiciel ?

Dans les paramètres d'applications de Windows, utilisez la désinstallation de l'application si elle est installée. Les réglages peuvent être conservés ; sauvegardez ce que vous souhaitez garder avant de retirer vos données locales. Les périphériques virtuels tiers se désinstallent séparément.

## Comment signaler un problème ou demander une fonction ?

Utilisez les formulaires GitHub. Les tickets sont publics : aucune information personnelle, audio privé, clé, mot de passe ou jeton ne doit y figurer.
