// Formulaire contrôlé : nom et message, avec validation avant ajout.
// Props attendues : onAjouter (fonction appelée avec le nouveau commentaire).
import { useState } from "react";

export default function CommentaireForm({ onAjouter }) {
  const [nom, setNom] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  function gererSoumission(event) {
    event.preventDefault();

    const nomValide = nom.trim();
    const messageValide = message.trim();

    if (!nomValide || !messageValide) {
      setErreur("Le nom et le message sont obligatoires.");
      return;
    }

    onAjouter({ name: nomValide, body: messageValide });
    setNom("");
    setMessage("");
    setErreur("");
  }

  return (
    <form className="barre-recherche" onSubmit={gererSoumission} noValidate>
      <label htmlFor="commentaire-nom">Nom</label>
      <input
        id="commentaire-nom"
        name="name"
        type="text"
        value={nom}
        onChange={(event) => setNom(event.target.value)}
        aria-invalid={Boolean(erreur && !nom.trim())}
        aria-describedby={erreur ? "commentaire-erreur" : undefined}
        required
      />

      <label htmlFor="commentaire-message">Message</label>
      <textarea
        id="commentaire-message"
        name="body"
        rows="4"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        aria-invalid={Boolean(erreur && !message.trim())}
        aria-describedby={erreur ? "commentaire-erreur" : undefined}
        required
      />

      {erreur && (
        <p id="commentaire-erreur" role="alert">
          {erreur}
        </p>
      )}

      <button type="submit" className="btn">
        Ajouter le commentaire
      </button>
    </form>
  );
}
