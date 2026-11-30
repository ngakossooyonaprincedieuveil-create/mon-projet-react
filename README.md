# Teranga Blog

Teranga Blog est une application de blog réalisée avec React et Vite. Elle permet de parcourir les articles et les auteurs, d'afficher les détails d'un article avec ses commentaires, de rechercher des articles et de gérer une liste de favoris.

Les articles et les auteurs sont chargés depuis l'API JSONPlaceholder. Les favoris et les commentaires ajoutés depuis l'interface restent en mémoire pendant la session.

## Site en ligne

Le site est déployé sur Vercel : [https://mon-projet-react-green.vercel.app/](https://mon-projet-react-green.vercel.app/).

## Lancer le projet

Prérequis : Node.js et npm.

```bash
npm install
npm run dev
```

Pour créer et prévisualiser une version de production :

```bash
npm run build
npm run preview
```

`npm run lint` lance Oxlint.

## Parcours disponibles

- `/` : accueil et derniers articles
- `/articles` : liste et recherche des articles
- `/articles/:id` : détails et commentaires
- `/auteurs` et `/auteurs/:id` : auteurs et leurs articles
- `/favoris` : articles enregistrés

Le fichier `vercel.json` configure le réacheminement des routes de l'application vers `index.html`, afin que les URL imbriquées fonctionnent aussi après un rechargement.

## Trois apprentissages

1. Les props permettent de transmettre un objet article à des composants réutilisables comme `ArticleCard` et `ListeArticles`.
2. `useState` permet de gérer les états de l'interface, notamment la recherche et les favoris, sans modifier directement les tableaux.
3. `useEffect` permet de charger des données distantes, de présenter les états de chargement et d'erreur, et d'annuler une requête devenue inutile.
