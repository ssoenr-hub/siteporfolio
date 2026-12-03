import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Signature from '../components/Signature';
import { projects, categories, getByCategory } from '../data/projects';

function Card({ project, index }) {
  return (
    <Link to={`/projects/${project.slug}`} className="card">
      <div className="card__media">
        <img
          src={project.cover}
          alt={project.tileTitle}
          loading="lazy"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <span className="card__num">{String(index + 1).padStart(2, '0')}</span>
        <div className="card__overlay">
          <h3 className="card__title">{project.tileTitle}</h3>
          <span className="card__arrow">↗</span>
        </div>
      </div>
    </Link>
  );
}

function CatSection({ cat, index }) {
  const projs = getByCategory(cat.id);
  if (!projs.length) return null;

  const lead = projs[0];
  const rest = projs.slice(1);

  return (
    <motion.section
      className="home-cat"
      id={cat.id}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="home-cat__head">
        <p className="home-cat__num">{String(index + 1).padStart(2, '0')}</p>
        <div className="home-cat__title-wrap">
          <Signature />
          <h2 className="home-cat__title">{cat.label}</h2>
        </div>
        <p className="home-cat__count">
          {projs.length} {projs.length > 1 ? 'projets' : 'projet'}
        </p>
      </header>

      <Link to={`/projects/${lead.slug}`} className="home-cat__lead">
        <div className="home-cat__lead-media">
          <img
            src={lead.cover}
            alt={lead.tileTitle}
            loading="lazy"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="home-cat__lead-overlay">
            <p className="home-cat__lead-num">01</p>
            <div className="home-cat__lead-foot">
              <h3 className="home-cat__lead-title">{lead.tileTitle}</h3>
              <span className="home-cat__lead-arrow">↗</span>
            </div>
          </div>
        </div>
      </Link>

      {rest.length > 0 && (
        <div className={`home-cat__grid ${rest.length <= 1 ? 'home-cat__grid--two' : ''}`}>
          {rest.map((p, i) => (
            <Card key={p.slug} project={p} index={i + 1} />
          ))}
        </div>
      )}
    </motion.section>
  );
}

export default function Home() {
  return (
    <div className="home">
      <header className="home__masthead">
        <div>
          <p className="home__eyebrow">
            <span><strong>Azashoots</strong> — Vol. 02</span>
            <span>Édition courante · 2026</span>
          </p>
          <p className="home__lede">
            Portrait du fer, du caoutchouc et des heures tardives. Quatre univers,
            une même attention au détail.
          </p>
          <p className="home__place">Lille · Valenciennes · France</p>
        </div>
        <h1 className="home__title">
          Édition<em className="home__title-em">02</em>
        </h1>
      </header>

      {categories.map((cat, i) => (
        <CatSection key={cat.id} cat={cat} index={i} />
      ))}
    </div>
  );
}
