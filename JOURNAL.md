# Journal de progression — Teranga Blog

Ce journal décrit l'état actuel du projet et les apprentissages appliqués.

## Étape 1 — JSX, props et composition

- Une carte reçoit un seul objet `article`.
- Les listes réutilisent `ArticleCard` via `ListeArticles`.

## Étape 2 — État local avec `useState`

- La recherche est contrôlée par l'état React.
- Les favoris sont partagés dans le layout et mis à jour sans mutation directe.

## Étape 3 — Listes, clés et formulaires

- Les listes d'articles et de favoris utilisent l'identifiant de l'article comme clé.
- Les formulaires contrôlés valident leurs champs avant d'ajouter un commentaire.

## Étape 4 — Effets et données distantes

- Les derniers articles et les listes chargent les données depuis JSONPlaceholder.
- Les requêtes vérifient les erreurs HTTP, affichent les états de chargement/erreur et sont annulées au démontage.

## Étape 5 — Navigation avec React Router

- Les pages utilisent les routes et les paramètres d'URL pour afficher les articles et les auteurs.
- La réécriture Vercel est configurée pour permettre le rechargement des routes imbriquées.

## Étape 6 — Vérification et livrables

- Le marqueur TODO de la page Articles a été retiré.
- Le README présente le projet, son lancement et trois apprentissages.
- Le dépôt comporte encore deux commits historiques. Ils n'ont pas été réécrits ou reconstruits artificiellement pour simuler un commit par étape.
- La configuration de déploiement est prête, mais aucun lien public n'est renseigné dans ce journal : une publication sur le compte d'hébergement du propriétaire reste nécessaire.
