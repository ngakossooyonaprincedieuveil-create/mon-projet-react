// Liste des articles chargés depuis l'API, avec recherche.
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import BarreRecherche, { filtrerArticles } from "../components/BarreRecherche";
import EtatRequete from "../components/EtatRequete";
import ListeArticles from "../components/ListeArticles";
import { API_URL } from "../constants";

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const { favoris, basculerFavori } = useOutletContext();

  useEffect(() => {
    const controleur = new AbortController();

    async function chargerArticles() {
      try {
        const reponse = await fetch(`${API_URL}/posts?_limit=12`, {
          signal: controleur.signal,
        });

        if (!reponse.ok) {
          throw new Error(`Erreur HTTP : ${reponse.status}`);
        }

        const donnees = await reponse.json();
        if (!Array.isArray(donnees)) {
          throw new Error("La réponse de l'API pour les articles est invalide.");
        }
        setArticles(donnees);
      } catch (erreurChargee) {
        if (!controleur.signal.aborted) {
          setErreur(erreurChargee.message);
        }
      } finally {
        if (!controleur.signal.aborted) {
          setChargement(false);
        }
      }
    }

    chargerArticles();

    return () => controleur.abort();
  }, []);

  const articlesFiltres = filtrerArticles(articles, recherche);
  const donnees = (
    <>
      <p>{articlesFiltres.length} article(s) affiché(s).</p>
      {articlesFiltres.length > 0 ? (
        <ListeArticles
          articles={articlesFiltres}
          favoris={favoris}
          onToggle={basculerFavori}
        />
      ) : (
        <p className="discret">Aucun article ne correspond à cette recherche.</p>
      )}
    </>
  );

  return (
    <main className="container my-4">
      <h1>Articles</h1>
      <BarreRecherche valeur={recherche} onChangement={setRecherche} />
      <EtatRequete
        chargement={chargement}
        erreur={erreur}
        donnees={donnees}
      />
    </main>
  );
}
