// Éditorial signature — filet fin se terminant par un petit carré tungstène.
// N'apparaît qu'à trois endroits : titre de section, rôle sur gate, pied de page.
export default function Signature({ className = '' }) {
  return (
    <span className={`sig ${className}`} aria-hidden="true">
      <span className="sig__rule" />
      <span className="sig__dot" />
    </span>
  );
}
