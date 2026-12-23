# Notes de version — brouillon, NE PAS PUBLIER en l'état

**Titre proposé :** Microphone Studio Ultimate — aperçu open source 2.0.0-beta.2  
**Type :** avant-première des sources uniquement si approuvée ; une version installable devra utiliser son propre commit et son propre numéro confirmés.  
**Tag :** à confirmer après contrôle des sources et des tags existants.  
**Commit :** à confirmer avant publication. Aucun tag n'est créé par ce document.

## Présentation et fonctionnalités présentes dans les sources

Microphone Studio Ultimate est un assistant Windows indépendant pour les microphones et les réglages OBS.

- Recherche de microphones et suggestions dans l'assistant ; les données du catalogue sont indicatives.
- Analyse du signal et calibration locale du bruit, recommandations de réglage.
- Connexion locale OBS WebSocket ; configuration des filtres pris en charge.
- Effets de voix avec tonalité ajustable et sélection de la sortie audio.
- Sound Alerts : effets synthétisés, import local de sons personnels, commandes de lecture et volume.
- Profils locaux et import/export ; intégration Stream Deck à valider sur matériel physique.

## État de validation et limites

- Compilation automatisée Windows et audits npm aux seuils CI précédemment réussis. Vérifier les résultats pour le commit réellement choisi.
- Un retour externe anonymisé fait état de 3 à 4 heures d'utilisation en direct sur Windows 10 avec un micro-casque Razer, sans bug signalé et avec plusieurs effets vocaux/tonalités fonctionnels. La version utilisée n'est pas confirmée ; ce témoignage ne valide pas toutes les fonctionnalités des sources actuelles.
- Aucune signature SignPath confirmée. Ne pas joindre ni recommander les artefacts internes non destinés à publication.
- Compatibilité universelle des micros, tests physiques de Stream Deck, stabilité de la dernière version, installation/désinstallation et mises à jour signées ne sont pas garantis.
- Un câble audio virtuel compatible installé séparément peut être nécessaire au routage vers OBS ou une autre application ; aucun pilote tiers n'est livré selon la documentation. Ne pas écarter les avertissements ou protections Windows.

## Accès à l'aperçu source

Le dépôt et les sources sont publics sous MIT. Les lecteurs et développeurs peuvent consulter le [README](README.md) et les [instructions de contribution](CONTRIBUTING.md). Il ne s'agit pas d'une version Windows signée prête à être installée.

Pour une version binaire future, remplacer ce paragraphe uniquement par des liens vers des artefacts réellement vérifiés, avec empreintes, identité de l'éditeur, version et documentation d'installation/désinstallation. Confirmer l'adéquation des notices de licence et confidentialité au contenu distribué.

## Retours et confidentialité

Les retours sont volontaires. Après activation des modèles de tickets : [signaler un bug ou proposer une amélioration](https://github.com/simulateurtoken/OBS-Microphone-Studio-Ultimate/issues/new/choose). Ne pas transmettre de fichiers audio personnels, de mots de passe, de jetons, d'identifiants ou de données privées dans un ticket. Voir [PRIVACY.md](PRIVACY.md) et [SECURITY.md](SECURITY.md).

## Avant validation

- [ ] Confirmer la version, le commit et les résultats CI correspondants.
- [ ] Confirmer que le texte décrit exactement les fichiers réellement proposés.
- [ ] Retirer les remarques de préparation et champs non résolus de ces notes avant publication.
- [ ] Valider le canal et le statut réel de la signature.
- [ ] Obtenir l'accord explicite du responsable de publication.
