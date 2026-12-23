# Audit et modernisation du site — 23 décembre 2026

Site officiel de présentation : https://oms-ultimate-public-edition.roanbag32.chatgpt.site

## Constats et corrections

| Constat dans la version 5 | Correction dans la version 6 |
| --- | --- |
| Site public proposant un ancien installateur bêta non signé, alors que le texte le réservait aux essais privés. | Boutons et liens de téléchargement supprimés. Les anciennes routes de téléchargement renvoient un statut 410 ; l'état de distribution renvoie ready:false. |
| Route de téléversement historique conçue pour un site privé, alors que le site est public. | Route retirée du service public ; elle renvoie 410. Aucun objet R2 historique supprimé ou modifié. |
| Documentation et état GitHub obsolètes (dépôt annoncé indisponible). | Liens vers le dépôt public, les versions, les guides, les tickets et les politiques de confidentialité/sécurité/signature. |
| Présentation et FAQ limitées. | Nouvelle bannière originale, présentation réorganisée, six tutoriels et dix-sept FAQ recherchables. |
| Catalogue indicatif. | Catalogue historique conservé : 1 213 entrées, recherche, filtrage, pagination et option universelle. |
| Aperçu illustratif d'interface ancienne. | Remplacé par un visuel de marque illustratif ; aucune capture d'une ancienne version n'est présentée comme actuelle. |

## Validation technique et limites

- Le service de déploiement confirme la version 6 publiée avec succès à la même adresse publique.
- Source du site : commit `836a653677341c205678c9cdccda98c428224032`.
- Contrôle local du Worker : six ressources chargées, réponses HEAD correctes, anciennes routes fermées, état de distribution non prêt, 1 213 fiches et ancres de navigation valides.
- Vérification syntaxique du JavaScript effectuée. La validation visuelle dans un navigateur et une vérification HTTP indépendante après mise en ligne ne sont pas attestées par cet audit.
- Ce travail ne démontre ni l'absence de vulnérabilité, ni la disponibilité d'un binaire certifié, ni un nombre de téléchargements. Les anciens objets de stockage ne sont pas supprimés, mais aucune route du code actuel ne les distribue.
- La bannière a été créée à l'aide d'ImageGen pour la communication du projet. Elle est illustrative et ne représente pas une capture de l'application ou un partenariat avec un fabricant. Le fichier WebP est utilisé dans la documentation ; ne pas le placer dans le dossier des actifs empaquetés de l'application.

## Actions restantes

- Effectuer une revue visuelle publique, desktop et mobile, et tester les parcours dans un navigateur réel.
- Lorsque la version installable sera vérifiée, choisir avec le mainteneur responsable le canal officiel et remplacer la page d'état par le lien validé après accord explicite.
- Actualiser les annonces uniquement avec des résultats et versions vérifiables.
