
// Affiche les commentaires d'un article.
// Props attendues : commentaires (tableau avec id, name, body).
export default function ListeCommentaires({ commentaires = [] }) {
  if (commentaires.length === 0) {
    return <p className="discret">Aucun commentaire pour cet article.</p>;
  }

  const commentairesRecents = [...commentaires].sort(
    (a, b) => Number(b.id) - Number(a.id)
  );

  return (
    <ul className="comment-list">
      {commentairesRecents.map((commentaire) => (
        <li className="comment-card" key={commentaire.id}>
          <h3>{commentaire.name}</h3>
          <p>{commentaire.body}</p>
        </li>
      ))}
    </ul>
  );
}
