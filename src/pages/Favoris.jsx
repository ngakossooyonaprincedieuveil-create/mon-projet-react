
// Articles mis en favori, partagés par le layout (useOutletContext).
import { useOutletContext } from "react-router";
import ArticleCard from "../components/ArticleCard";

export default function Favoris() {
  const { favoris, basculerFavori } = useOutletContext();

  return (
    <main className="container my-4">
      <h1>Mes favoris</h1>
      {favoris.length === 0 ? (
        <p className="discret">Vous n'avez pas encore ajouté d'article aux favoris.</p>
      ) : (
        <div className="grille">
          {favoris.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              estFavori
              onToggle={basculerFavori}
            />
          ))}
        </div>
      )}
    </main>
  );
}
