// Page 404, affichée pour toute URL inconnue.
import { Link } from "react-router";

export default function Introuvable() {
  return (
    <main className="container my-5 text-center">
      <h1 className="display-4">404</h1>
      <h2 className="h4">Page introuvable</h2>
      <p className="discret">
        La page que vous cherchez n'existe pas ou a été déplacée.
      </p>
      <Link className="btn" to="/">
        Retour à l'accueil
      </Link>
    </main>
  );
}
