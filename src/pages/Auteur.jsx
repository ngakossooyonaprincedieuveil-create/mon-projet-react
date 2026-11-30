
// Fiche d'un auteur (paramètre d'URL id) et ses articles.
import { useEffect, useState } from "react";
import { useOutletContext, useParams } from "react-router";
import EtatRequete from "../components/EtatRequete";
import ListeArticles from "../components/ListeArticles";
import { API_URL } from "../constants";

export default function Auteur() {
  const { id } = useParams();
  const { favoris, basculerFavori } = useOutletContext();
  const [auteur, setAuteur] = useState(null);
  const [articles, setArticles] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controleur = new AbortController();
    const auteurId = Number(id);

    async function chargerAuteurEtArticles() {
      setChargement(true);
      setErreur(null);

      if (!Number.isInteger(auteurId) || auteurId < 1) {
        setErreur("Identifiant d'auteur invalide.");
        setChargement(false);
        return;
      }

      try {
        const [reponseAuteur, reponseArticles] = await Promise.all([
          fetch(`${API_URL}/users/${auteurId}`, {
            signal: controleur.signal,
          }),
          fetch(`${API_URL}/posts?userId=${auteurId}`, {
            signal: controleur.signal,
          }),
        ]);

        if (!reponseAuteur.ok) {
          throw new Error(`Impossible de charger l'auteur (HTTP ${reponseAuteur.status}).`);
        }
        if (!reponseArticles.ok) {
          throw new Error(`Impossible de charger ses articles (HTTP ${reponseArticles.status}).`);
        }

        const [donneesAuteur, donneesArticles] = await Promise.all([
          reponseAuteur.json(),
          reponseArticles.json(),
        ]);

        if (!donneesAuteur?.id || !donneesAuteur.name) {
          throw new Error("Auteur introuvable.");
        }
        if (!Array.isArray(donneesArticles)) {
          throw new Error("La réponse de l'API pour les articles est invalide.");
        }

        setAuteur(donneesAuteur);
        setArticles(donneesArticles);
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

    chargerAuteurEtArticles();
    return () => controleur.abort();
  }, [id]);

  const donnees = auteur && (
    <>
      <section aria-labelledby="titre-auteur">
        <h1 id="titre-auteur">{auteur.name}</h1>
        <p>{auteur.email}</p>
        {auteur.phone && <p>Téléphone : {auteur.phone}</p>}
        {auteur.website && <p>Site web : {auteur.website}</p>}
        {auteur.company?.name && <p>Entreprise : {auteur.company.name}</p>}
        {auteur.address?.city && <p>Ville : {auteur.address.city}</p>}
      </section>

      <section aria-labelledby="titre-articles-auteur">
        <h2 id="titre-articles-auteur" className="h4">
          Articles de {auteur.name} ({articles.length})
        </h2>
        {articles.length > 0 ? (
          <ListeArticles
            articles={articles}
            favoris={favoris}
            onToggle={basculerFavori}
          />
        ) : (
          <p className="discret">Cet auteur n'a pas encore d'article.</p>
        )}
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
