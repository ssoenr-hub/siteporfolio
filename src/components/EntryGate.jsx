import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Signature from './Signature';

const STORAGE_KEY = 'aza_entered_v3';

export default function EntryGate({ onEnter }) {
  const handleEnter = () => {
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
    onEnter();
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <motion.div
      className="gate"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Vertical hairlines — subtle editorial grid */}
      <div className="gate__rules" aria-hidden="true">
        <span className="gate__rule gate__rule--1" />
        <span className="gate__rule gate__rule--2" />
      </div>

      <div className="gate__content">
        <header className="gate__masthead">
          <div className="gate__masthead-group">
            <strong>Azashoots</strong>
            <span>·</span>
            <span>Vol. 02 — 2026</span>
          </div>
          <div className="gate__masthead-group">
            <span>Lille · Valenciennes</span>
          </div>
        </header>

        <div className="gate__center">
          <motion.div
            className="gate__title-wrap"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="gate__kicker">
              <Signature />
              <span>Portfolio · Édition courante</span>
            </p>
            <h1 className="gate__name">
              Idrolle
              <em>Enrique</em>
            </h1>
            <p className="gate__tag">
              Photographe &amp; vidéaste cinématique.
              <br />
              <em>Fer, caoutchouc, tungstène, béton.</em>
            </p>
          </motion.div>

          <motion.div
            className="gate__right"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="gate__enter"
              onClick={handleEnter}
            >
              <span>Entrer</span>
              <span className="gate__enter-arrow">↗</span>
            </button>
            <p className="gate__hint">
              Appuyez sur Entrée pour ouvrir le dossier
            </p>
          </motion.div>
        </div>

        <footer className="gate__foot">
          <span>Édition courante — N°01</span>
          <span>Quatre univers · Un regard</span>
          <span>2026</span>
        </footer>
      </div>
    </motion.div>
  );
}

EntryGate.shouldShow = () => {
  try { return localStorage.getItem(STORAGE_KEY) !== '1'; }
  catch (e) { return true; }
};
