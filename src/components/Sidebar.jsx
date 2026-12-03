import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { categories, getByCategory } from '../data/projects';

export default function Sidebar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [expandedCat, setExpandedCat] = useState(null);

  useEffect(() => {
    const m = pathname.match(/^\/projects\/(.+)$/);
    if (m) {
      const projectCat = categories.find((c) =>
        getByCategory(c.id).some((p) => p.slug === m[1])
      );
      if (projectCat) setExpandedCat(projectCat.id);
    }
  }, [pathname]);

  useEffect(() => { setOpen(false); }, [pathname]);

  const toggleCat = (id) => setExpandedCat((cur) => (cur === id ? null : id));

  return (
    <>
      <button
        type="button"
        className="sidebar-burger"
        aria-label={open ? 'Fermer' : 'Menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={open ? 'is-open' : ''} />
        <span className={open ? 'is-open' : ''} />
      </button>

      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <NavLink to="/" className="sidebar__brand">
          <span className="sidebar__brand-name">Idrolle Enrique</span>
          <span className="sidebar__brand-role">Photographe &amp; vidéaste</span>
        </NavLink>

        <nav className="sidebar__nav">
          <p className="sidebar__group-label">Portfolio</p>

          {categories.map((cat) => {
            const projects = getByCategory(cat.id);
            const isExpanded = expandedCat === cat.id;
            return (
              <div key={cat.id} className="sidebar__cat">
                <button
                  type="button"
                  className="sidebar__cat-btn"
                  onClick={() => toggleCat(cat.id)}
                  aria-expanded={isExpanded}
                >
                  <span>{cat.label}</span>
                  <span className="sidebar__cat-count">{projects.length}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.ul
                      className="sidebar__sub"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {projects.map((p) => (
                        <li key={p.slug}>
                          <NavLink
                            to={`/projects/${p.slug}`}
                            className={({ isActive }) =>
                              `sidebar__sub-link ${isActive ? 'is-active' : ''}`
                            }
                          >
                            {p.tileTitle}
                          </NavLink>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <p className="sidebar__group-label">Infos</p>
          <NavLink to="/about" className="sidebar__link">
            À propos / Contact
          </NavLink>
        </nav>

        <footer className="sidebar__foot">
          <div className="sidebar__social">
            <a
              href="https://instagram.com/azashoots.fr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
            </a>
            <a href="mailto:enriqueidrlpro@gmail.com" aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="5" width="18" height="14" rx="1" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </a>
            <a href="tel:+33656661189" aria-label="Téléphone">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 5a2 2 0 0 1 2-2h2l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v2a2 2 0 0 1-2 2A16 16 0 0 1 4 5z" />
              </svg>
            </a>
          </div>
          <p className="sidebar__copy">
            © Idrolle Enrique<br />Tous droits réservés
          </p>
        </footer>
      </aside>

      <AnimatePresence>
        {open && (
          <motion.div
            className="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
