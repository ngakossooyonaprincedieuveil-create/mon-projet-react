
// Affiche une liste de cartes d'articles.

import ArticleCard from "./ArticleCard";

// Props attendues : articles et favoris (tableaux d'articles), onToggle (fonction).
export default function ListeArticles({
  articles = [],
  favoris = [],
  onToggle,
}) {
  return (
    <div className="grille">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          estFavori={favoris.some((favori) => favori.id === article.id)}
          onToggle={onToggle ? () => onToggle(article) : undefined}
          afficherLienDetail
        />
      ))}
    </div>
  );
}
