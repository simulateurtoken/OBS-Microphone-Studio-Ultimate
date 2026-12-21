# Microsoft Store — préparation de l'édition MSIX

Cette branche conserve la version GitHub/SignPath indépendante sur main. Le paquet
Store ne nécessite pas de certificat de signature personnel pour la soumission
MSIX : le Store le signe lors de la publication après certification.

## Ce qui est prêt
- Script de préparation de l'arborescence et manifeste MSIX x64 ; Windows 10
  2004 (10.0.19041) et Windows 11 ciblés, sous réserve d'essais réels.
- Logos originaux aux dimensions 50, 44 et 150 px.
- Logiciel Win32 Electron empaqueté en application desktop full trust, accès
  micro déclaré ; aucun privilège administrateur demandé.
- Mise à jour externe désactivée pour une exécution Store et suppression du
  flux app-update.yml ; le Store gère installation et mises à jour.
- Workflow de packaging Windows SDK avec MakeAppx ; archive et identité
  vérifiées ; artefact non signé. Le mode test utilise une identité fictive
  explicitement non publiable. Le mode submission exige l'identité réelle.
  Il ne signe ni n'envoie quoi que ce soit au Store.
- Politique de confidentialité : PRIVACY.md, à valider par le mainteneur.

## Étapes à réaliser par un éditeur habilité
Si nécessaire, un parent/responsable légal doit être l'éditeur habilité, gérer
le compte et les engagements. Ne pas fournir une fausse identité. Ne pas
transmettre de pièce d'identité, de selfie, mot de passe ou code dans le chat.

1. Aller à https://storedeveloper.microsoft.com/ et suivre l'inscription
   Windows et Xbox appropriée au projet. L'inscription est gratuite dans le
   nouveau parcours, sous réserve des conditions d'éligibilité. Lire et
   accepter soi-même les conditions, puis effectuer la vérification d'identité
   uniquement sur Microsoft. Aucune inscription n'a été effectuée ici.
2. Dans Partner Center, créer une application et réserver un nom disponible.
   Proposition indépendante : **Microphone Studio Ultimate**. Ne pas supposer
   une affiliation ou un aval du projet OBS ou d'Elgato.
3. Relever, depuis la page Product identity de l'application, les valeurs
   publiques de package : Package/Identity/Name, Package/Identity/Publisher,
   PublisherDisplayName et le nom d'application réservé. Il ne faut fournir
   aucune donnée de vérification personnelle ou secret. La version MSIX
   utilise quatre chiffres (dernière composante 0).
4. La branche microsoft-store utilise maintenant les valeurs publiques de
   l’identité attribuée par Partner Center ; chaque push construit un paquet
   de soumission non signé, sans envoi ni publication. Le titulaire peut
   remplacer ces valeurs dans GitHub
   Settings > Secrets and variables > Actions > Variables :
   - STORE_IDENTITY_NAME : Name exact attribué
   - STORE_PUBLISHER : Publisher exact attribué (CN=...)
   - STORE_DISPLAY_NAME : nom exact réservé
   - STORE_PUBLISHER_DISPLAY_NAME : nom public exact de l'éditeur
   - STORE_PACKAGE_VERSION : par exemple 2.0.2.0 pour une première version,
     à confirmer selon l'historique de soumission.
   Après revue et fusion du workflow dans main, il peut aussi être lancé
   manuellement en mode submission.
   Télécharger l'artefact msix-submission-non-signe. Ne pas utiliser le paquet
   de test pour une soumission. Ne pas rendre le paquet non signé directement
   accessible aux utilisateurs.
5. Compléter la fiche française ci-dessous dans Partner Center et la politique
   de confidentialité publique (lien vers PRIVACY.md une fois validée et
   fusionnée). Compléter les champs de contact, questionnaire d'âge,
   classification et déclarations de façon exacte. Faire des captures de la
   véritable application sous Windows ; aucune capture simulée. Expliquer
   runFullTrust : accès local aux périphériques audio, rendu Win32 Electron,
   contrôle de raccourcis explicitement configurés et connexion loopback à OBS
   ou Stream Deck. Pas de service système installé, ni pilote inclus.
6. Sur Windows, tester l'installation en environnement de développement autorisé
   et le lancement, la capture micro, OBS WebSocket, les profils et migrations,
   Voice FX, soundboard et Stream Deck, raccourcis, stockage MSIX,
   désinstallation et mises à jour via Store. Ne pas contourner SmartScreen.
   Vérifier les licences tierces et résoudre les alertes npm résiduelles.
7. Le mainteneur vérifie les informations puis soumet le paquet au Store et
   valide les engagements. Attendre la certification réelle ; corriger chaque
   refus. Après approbation, obtenir l'URL de fiche publique, puis seulement
   modifier le site pour ajouter le téléchargement Microsoft Store.
   Le bouton EXE bêta actuel et la publication SignPath sont indépendants.

## Fiche proposée (brouillon, sans preuve de certification)
Nom : Microphone Studio Ultimate
Catégorie : Utilitaires et outils (à confirmer dans Partner Center)
Prix : gratuit, sans achats intégrés
Description courte : Configurez votre microphone, analysez votre voix et
préparez vos filtres OBS à partir d'un assistant audio local.
Description longue : Recherchez votre microphone dans un catalogue
indicatif ou ajoutez le vôtre. Mesurez votre niveau, votre bruit de fond,
ajustez l'égaliseur, préparez des réglages de filtres OBS, enregistrez vos
profils et utilisez les effets vocaux et la soundboard. Les raccourcis
clavier globaux sont libres et ne sont pas assignés par défaut. Le module
Stream Deck séparé est en bêta. OBS n'est pas fourni ; certaines fonctions
nécessitent OBS WebSocket ou un câble audio virtuel installé séparément.
Les valeurs sont des points de départ, non des réglages certifiés.
Tags proposés : microphone, audio, OBS, podcast, streaming, soundboard.
Langue principale : français.
Captures : à prendre lors des essais Windows réels.
Configuration : Windows 10 2004+ ou Windows 11 x64 (à vérifier en pratique).

## Sources
https://learn.microsoft.com/en-us/windows/apps/publish/store-readiness-checklist
https://learn.microsoft.com/en-us/windows/apps/dev-tools/winapp-cli/guides/electron-packaging
https://learn.microsoft.com/en-us/windows/apps/publish/partner-center/partner-center-developer-account
https://learn.microsoft.com/windows/apps/publish/store-policies
