// Liste des auteurs chargés depuis l'API.
import { useEffect, useState } from "react";
import { Link } from "react-router";
import EtatRequete from "../components/EtatRequete";
import { API_URL } from "../constants";

export default function Auteurs() {
  const [auteurs, setAuteurs] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controleur = new AbortController();

    async function chargerAuteurs() {
      try {
        const reponse = await fetch(`${API_URL}/users`, {
          signal: controleur.signal,
        });

        if (!reponse.ok) {
          throw new Error(`Impossible de charger les auteurs (HTTP ${reponse.status}).`);
        }

        const donnees = await reponse.json();
        if (!Array.isArray(donnees)) {
          throw new Error("La réponse de l'API pour les auteurs est invalide.");
        }

        setAuteurs(donnees);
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

    chargerAuteurs();
    return () => controleur.abort();
  }, []);

  const donnees = auteurs.length > 0 ? (
    <div className="grille">
      {auteurs.map((auteur) => (
        <article className="card" key={auteur.id}>
          <div className="card-body">
            <h2 className="h5">{auteur.name}</h2>
            <p>{auteur.email}</p>
            {auteur.company?.name && <p>{auteur.company.name}</p>}
            <Link className="btn" to={`/auteurs/${auteur.id}`}>
              Voir le profil
            </Link>
          </div>
        </article>
      ))}
    </div>
  ) : (
    <p className="discret">Aucun auteur à afficher.</p>
  );

  return (
    <main className="container my-4">
      <h1>Auteurs</h1>
      <EtatRequete
        chargement={chargement}
        erreur={erreur}
        donnees={donnees}
      />
    </main>
  );
}
