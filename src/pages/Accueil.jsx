// Page d'accueil : présentation et les derniers articles.
import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router';
import EtatRequete from '../components/EtatRequete';
import ListeArticles from '../components/ListeArticles';
import BarreRecherche, { filtrerArticles } from '../components/BarreRecherche';
import { API_URL } from '../constants';

export default function Accueil() {
  const { favoris, basculerFavori } = useOutletContext();
  const [articles, setArticles] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controleur = new AbortController();

    async function chargerArticlesRecents() {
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
      } catch (erreurRequete) {
        if (!controleur.signal.aborted) {
          setErreur(erreurRequete.message);
        }
      } finally {
        if (!controleur.signal.aborted) {
          setChargement(false);
        }
      }
    }

    chargerArticlesRecents();
    return () => controleur.abort();
  }, []);

  const articlesFiltres = filtrerArticles(articles, recherche);
  const listeArticles = (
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
    <main className="container my-5">
      <div className="row">
        <div className="col-12 text-center mb-4">
          <img
            className="brand-logo"
            src="/logo-teranga-blog.png"
            alt="Logo Teranga Blog"
          />
          <h1 className="display-4">Teranga Blog</h1>
          <p className="lead text-secondary">Bienvenue sur mon espace de partage propulsé par React et Bootstrap.</p>
        </div>
      </div>

      <aside className="favorites-counter card" aria-live="polite">
        <span className="favorites-counter-label">Mes favoris</span>
        <strong className="favorites-counter-number">{favoris.length}</strong>
        <span>{favoris.length > 1 ? "articles enregistrés" : "article enregistré"}</span>
      </aside>

      <section className="row justify-content-center">
        <div className="col-md-8">
          <h2 className="h4 mb-3 border-bottom pb-2">Articles récents</h2>
          <BarreRecherche valeur={recherche} onChangement={setRecherche} />
          <EtatRequete
            chargement={chargement}
            erreur={erreur}
            donnees={listeArticles}
          />
        </div>
      </section>
    </main>
  );
}