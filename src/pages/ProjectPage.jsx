import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Signature from '../components/Signature';
import PhotoGrid from '../components/PhotoGrid';
import FybCatalog from '../components/project/FybCatalog';
import MultiShoot from '../components/project/MultiShoot';
import { getProject, getNextInCategory } from '../data/projects';

export default function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.tileTitle} · Azashoots`;
    return () => {
      document.title = 'Idrolle Enrique — Photographe & vidéaste · Azashoots';
    };
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  const next = getNextInCategory(slug);
  const titleLines = project.title.split('\n');

  return (
    <article className="proj">
      <motion.div
        className="proj__lead"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={project.cover} alt={project.tileTitle} loading="eager" />
      </motion.div>

      <header className="proj__caption">
        <div>
          <motion.p
            className="proj__kicker"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <Signature />
            {project.kicker}
          </motion.p>
          <motion.h1
            className="proj__title"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {titleLines.map((line, i) =>
              i === 0 ? (
                <span key={i}>{line}{titleLines.length > 1 && <br />}</span>
              ) : (
                <em key={i}>{line}</em>
              )
            )}
          </motion.h1>
          {project.intro && (
            <p className="proj__intro">{project.intro}</p>
          )}
        </div>
        <motion.dl
          className="proj__meta"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {project.facts.map(([k, v]) => (
            <div key={k} className="proj__meta-item">
              <dt>{k}</dt>
              <dd>
                {String(v).split('\n').map((l, i, arr) => (
                  <span key={i}>{l}{i < arr.length - 1 && <br />}</span>
                ))}
              </dd>
            </div>
          ))}
        </motion.dl>
      </header>

      {project.catalog ? (
        <div className="proj__gallery">
          <FybCatalog />
        </div>
      ) : project.shoots ? (
        <div className="proj__gallery">
          <MultiShoot shoots={project.shoots} name={project.tileTitle} />
        </div>
      ) : (
        <div className="proj__gallery">
          <PhotoGrid images={project.gallery} name={project.tileTitle} columns={3} />
        </div>
      )}

      {project.video && !project.shoots && (
        <div className="proj__video">
          <p className="proj__video-label">
            <Signature />
            La vidéo
          </p>
          <figure className="proj__video-frame">
            <video
              controls
              muted
              loop
              playsInline
              preload="metadata"
              poster={project.videoPoster}
            >
              <source src={project.video} type="video/mp4" />
            </video>
          </figure>
        </div>
      )}

      {project.pull && (
        <p className="proj__pull">
          {project.pull.pre}<br />
          <em>{project.pull.em}</em>{project.pull.post}
        </p>
      )}

      <footer className="proj__foot">
        <Link to="/about#contact" className="proj__cta">
          <span>Démarrer un projet</span>
          <span className="proj__cta-arrow">↗</span>
        </Link>
        {next && (
          <Link to={`/projects/${next.slug}`} className="proj__next">
            <span className="proj__next-label">Projet suivant</span>
            <span className="proj__next-name">{next.tileTitle}</span>
          </Link>
        )}
      </footer>
    </article>
  );
}
