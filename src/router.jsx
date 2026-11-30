import { createBrowserRouter } from "react-router";
import LayoutPrincipal from "./layouts/LayoutPrincipal";
import Accueil from "./pages/Accueil";
import Article from "./pages/Article";
import Articles from "./pages/Articles";
import Auteur from "./pages/Auteur";
import Auteurs from "./pages/Auteurs";
import Connexion from "./pages/Connexion";
import Favoris from "./pages/Favoris";
import Introuvable from "./pages/Introuvable";
import MonEspace from "./pages/MonEspace";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutPrincipal />,
    children: [
      { index: true, element: <Accueil /> },
      { path: "articles", element: <Articles /> },
      { path: "articles/:id", element: <Article /> },
      { path: "auteurs/:id", element: <Auteur /> },
      { path: "auteurs", element: <Auteurs /> },
      { path: "favoris", element: <Favoris /> },
      { path: "connexion", element: <Connexion /> },
      { path: "mon-espace", element: <MonEspace /> },
      { path: "*", element: <Introuvable /> },
    ],
  },
]);


