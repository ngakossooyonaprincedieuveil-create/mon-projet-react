// Page protégée : accessible seulement une fois connecté.
import { Navigate, useNavigate, useOutletContext } from "react-router";

export default function MonEspace() {
  const { utilisateur, deconnecter } = useOutletContext();
  const naviguer = useNavigate();

  if (!utilisateur) return <Navigate to="/connexion" replace />;

  function gererDeconnexion() {
    deconnecter();
    naviguer("/connexion", { replace: true });
  }

  return (
    <main className="container my-4">
      <h1>Mon espace</h1>
      <p>Vous êtes connecté avec l'adresse {utilisateur.email}.</p>
      <button
        type="button"
        className="btn btn-outline-danger"
        onClick={gererDeconnexion}
      >
        Se déconnecter
      </button>
    </main>
  );
}
