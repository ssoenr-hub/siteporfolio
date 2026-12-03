import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Signature from './Signature';

const STORAGE_KEY = 'aza_entered_v2';

export default function EntryGate({ onEnter }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleEnter = () => {
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
    onEnter();
  };

  return (
    <motion.div
      className="gate"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="gate__photo">
        <img
          src="/assets/Athlete/Gregoire/shoot%201/cover.jpg"
          alt=""
          onError={(e) => { e.target.style.display = 'none'; }}
        />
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
          <motion.h1
            className="gate__name"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            Idrolle
            <em>Enrique</em>
          </motion.h1>

          <motion.div
            className="gate__right"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="gate__role">
              Photographe &amp; vidéaste cinématique
              <Signature />
            </p>
            <button
              type="button"
              className="gate__enter"
              onClick={handleEnter}
            >
              <span>Entrer</span>
              <span className="gate__enter-arrow">↗</span>
            </button>
          </motion.div>
        </div>

        <footer className="gate__foot">
          <span>Édition courante</span>
          <span>N°01</span>
        </footer>
      </div>
    </motion.div>
  );
}

EntryGate.shouldShow = () => {
  try { return localStorage.getItem(STORAGE_KEY) !== '1'; }
  catch (e) { return true; }
};
