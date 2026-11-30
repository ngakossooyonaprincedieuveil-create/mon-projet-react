// Page de connexion simulée.
import { useState } from "react";
import { Navigate, useNavigate, useOutletContext } from "react-router";

export default function Connexion() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const { utilisateur, connecter } = useOutletContext();
  const naviguer = useNavigate();

  function gererConnexion(event) {
    event.preventDefault();

    if (!event.currentTarget.checkValidity() || !motDePasse.trim()) {
      setErreur("Saisissez une adresse e-mail valide et un mot de passe.");
      return;
    }

    connecter(email.trim());
    setMotDePasse("");
    naviguer("/mon-espace");
  }

  if (utilisateur) return <Navigate to="/mon-espace" replace />;

  return (
    <main className="container my-4">
      <h1>Connexion</h1>
      <p>
        Connexion de démonstration : aucun identifiant n'est vérifié par un
        serveur.
      </p>

      <form className="barre-recherche" onSubmit={gererConnexion} noValidate>
        <label htmlFor="connexion-email">Adresse e-mail</label>
        <input
          id="connexion-email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(erreur)}
          aria-describedby={erreur ? "connexion-erreur" : undefined}
          required
        />

        <label htmlFor="connexion-mot-de-passe">Mot de passe</label>
        <input
          id="connexion-mot-de-passe"
          type="password"
          autoComplete="current-password"
          value={motDePasse}
          onChange={(event) => setMotDePasse(event.target.value)}
          aria-invalid={Boolean(erreur)}
          aria-describedby={erreur ? "connexion-erreur" : undefined}
          required
        />

        {erreur && (
          <p id="connexion-erreur" role="alert">
            {erreur}
          </p>
        )}

        <button type="submit" className="btn">
          Se connecter
        </button>
      </form>
    </main>
  );
}
