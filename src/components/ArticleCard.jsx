
// Carte d'un article.
// Props attendues : article (objet avec id, title, body), estFavori et onToggle.
import { Link } from "react-router";

export default function ArticleCard({
  article,
  estFavori = false,
  onToggle,
  afficherLienDetail = false
}) {
  return (
    <article className="card mb-3">
      <div className="card-body">
        <h2 className="h5">{article.title}</h2>
        <p>{article.body}</p>
        {onToggle && (
          <button
            type="button"
            className={estFavori ? "btn btn-danger" : "btn btn-outline-danger"}
            onClick={() => onToggle(article)}
            aria-pressed={estFavori}
          >
            {estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
          </button>
        )}
        {afficherLienDetail && article.id && (
          <Link className="btn" to={`/articles/${article.id}`}>
            Voir les détails
          </Link>
        )}
      </div>
    </article>
  );
}
