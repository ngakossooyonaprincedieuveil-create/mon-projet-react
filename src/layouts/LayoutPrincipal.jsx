import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router';

export default function LayoutPrincipal() {
  const [favoris, setFavoris] = useState([]);
  const [utilisateur, setUtilisateur] = useState(null);

  function basculerFavori(article) {
    setFavoris((favorisActuels) =>
      favorisActuels.some((favori) => favori.id === article.id)
        ? favorisActuels.filter((favori) => favori.id !== article.id)
        : [...favorisActuels, article]
    );
  }

  function connecter(email) {
    setUtilisateur({ email });
  }

  function deconnecter() {
    setUtilisateur(null);
  }

  const contextePartage = {
    favoris,
    basculerFavori,
    utilisateur,
    connecter,
    deconnecter,
  };

  return (
    <div className="site-layout">
      <header>
        <nav className="site-navbar" aria-label="Navigation principale">
          <div className="site-navbar-inner container">
            <Link
              className="site-brand"
              to="/"
              aria-label="Teranga Blog, accueil"
            >
              <img
                src="/logo-teranga-blog.png"
                alt="Logo Teranga Blog"
                className="site-brand-logo"
              />
            </Link>

            <div className="site-nav-links">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive ? 'site-nav-link active' : 'site-nav-link'
                }
              >
                Accueil
              </NavLink>
              <NavLink
                to="/articles"
                className={({ isActive }) =>
                  isActive ? 'site-nav-link active' : 'site-nav-link'
                }
              >
                Articles
              </NavLink>
              <NavLink
                to="/auteurs"
                className={({ isActive }) =>
                  isActive ? 'site-nav-link active' : 'site-nav-link'
                }
              >
                Auteurs
              </NavLink>
              <NavLink
                to="/favoris"
                className={({ isActive }) =>
                  isActive ? 'site-nav-link active' : 'site-nav-link'
                }
              >
                Favoris ({favoris.length})
              </NavLink>
              {utilisateur ? (
                <NavLink
                  to="/mon-espace"
                  className={({ isActive }) =>
                    isActive ? 'site-nav-link active' : 'site-nav-link'
                  }
                >
                  Mon espace
                </NavLink>
              ) : (
                <NavLink
                  to="/connexion"
                  className={({ isActive }) =>
                    isActive ? 'site-nav-link active' : 'site-nav-link'
                  }
                >
                  Connexion
                </NavLink>
              )}
            </div>
          </div>
        </nav>
      </header>

      <div className="site-content">
        <Outlet context={contextePartage} />
      </div>

      <footer className="site-footer">
        <div className="container site-footer-inner">
          <span>© {new Date().getFullYear()} Teranga Blog</span>
          <span>Un espace de partage et de découverte.</span>
        </div>
      </footer>
    </div>
  );
}
