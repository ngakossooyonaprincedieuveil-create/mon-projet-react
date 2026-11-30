// Champ de recherche contrôlé.
// Props attendues : valeur (texte), onChangement (fonction).
function normaliserTexte(texte) {
  return String(texte ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .trim();
}

export function filtrerArticles(articles, recherche) {
  const titreRecherche = normaliserTexte(recherche);
  return articles.filter((article) =>
    normaliserTexte(article.title).includes(titreRecherche)
  );
}

export default function BarreRecherche({ valeur, onChangement }) {
  return (
    <div className="barre-recherche">
      <label htmlFor="recherche-articles">Rechercher un article</label>
      <input
        id="recherche-articles"
        type="search"
        value={valeur}
        onChange={(event) => onChangement(event.target.value)}
        placeholder="Rechercher par titre"
      />
    </div>
  );
}
