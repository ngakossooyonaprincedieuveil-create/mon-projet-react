
// Détail d'un article (paramètre d'URL id) et ses commentaires.
import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router";
import ArticleCard from "../components/ArticleCard";
import CommentaireForm from "../components/CommentaireForm";
import EtatRequete from "../components/EtatRequete";
import ListeCommentaires from "../components/ListeCommentaires";
import { API_URL } from "../constants";

export default function Article() {
  const { id } = useParams();
  const { favoris, basculerFavori } = useOutletContext();
  const [article, setArticle] = useState(null);
  const [commentaires, setCommentaires] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  function ajouterCommentaire(nouveauCommentaire) {
    setCommentaires((commentairesActuels) => {
      const nouvelId =
        commentairesActuels.reduce(
          (idMax, commentaire) => Math.max(idMax, commentaire.id),
          0
        ) + 1;

      return [...commentairesActuels, { id: nouvelId, ...nouveauCommentaire }];
    });
  }

  useEffect(() => {
    const controleur = new AbortController();
    const articleId = Number(id);

    async function chargerArticleEtCommentaires() {
      setChargement(true);
      setErreur(null);

      if (!Number.isInteger(articleId) || articleId < 1) {
        setErreur("Identifiant d'article invalide.");
        setChargement(false);
        return;
      }

      try {
        const [reponseArticle, reponseCommentaires] = await Promise.all([
          fetch(`${API_URL}/posts/${articleId}`, { signal: controleur.signal }),
          fetch(`${API_URL}/posts/${articleId}/comments`, { signal: controleur.signal }),
        ]);

        if (!reponseArticle.ok) {
          throw new Error(`Impossible de charger l'article (HTTP ${reponseArticle.status}).`);
        }
        if (!reponseCommentaires.ok) {
          throw new Error(`Impossible de charger les commentaires (HTTP ${reponseCommentaires.status}).`);
        }

        const [donneesArticle, donneesCommentaires] = await Promise.all([
          reponseArticle.json(),
          reponseCommentaires.json(),
        ]);

        if (!donneesArticle?.id || !donneesArticle.title || !donneesArticle.body) {
          throw new Error("Article introuvable.");
        }

        setArticle(donneesArticle);
        setCommentaires(donneesCommentaires);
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

    chargerArticleEtCommentaires();
    return () => controleur.abort();
  }, [id]);

  const donnees = article && (
    <>
      <section aria-labelledby="titre-article">
        <h1 id="titre-article" className="h4">Détail de l'article</h1>
        <ArticleCard
          article={article}
          estFavori={favoris.some((favori) => favori.id === article.id)}
          onToggle={basculerFavori}
        />
      </section>
      <section aria-labelledby="titre-commentaires">
        <h2 id="titre-commentaires" className="h4">Commentaires ({commentaires.length})</h2>
        <ListeCommentaires commentaires={commentaires} />
        <CommentaireForm onAjouter={ajouterCommentaire} />
      </section>
    </>
  );

  return (
    <main className="container my-4">
      <EtatRequete
        chargement={chargement}
        erreur={erreur}
        donnees={donnees}
      />
    </main>
  );
}
