// Affiche l'état de chargement, l'erreur éventuelle ou le contenu demandé.
export default function EtatRequete({ chargement, erreur, donnees }) {
  if (chargement) {
    return <p className="discret" role="status">Chargement...</p>;
  }

  if (erreur) {
    return <p className="discret" role="alert">Erreur : {erreur}</p>;
  }

  return donnees ?? <p className="discret">Aucune donnée à afficher.</p>;
}
