import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Signature from '../components/Signature';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'À propos / Contact · Azashoots';
  }, []);

  return (
    <article className="about">
      <motion.header
        className="about__head"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="about__kicker">
          <Signature />
          À propos
        </p>
        <h1 className="about__title">
          Idrolle <em>Enrique</em>
        </h1>
        <p className="about__role">
          Photographe &amp; vidéaste cinématique — Lille / Valenciennes
        </p>
      </motion.header>

      <section className="about__body">
        <motion.div
          className="about__portrait"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.28, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src="/assets/about/portrait.jpg"
            alt="Portrait d'Idrolle Enrique"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          className="about__bio"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <p>
            Photographe et vidéaste basé entre <strong>Lille</strong> et <strong>Valenciennes</strong>.
            Je travaille lentement, à la lumière continue, dans les salles aux heures
            calmes — là où le fer et le silence font le portrait.
          </p>
          <p>
            Quatre dossiers permanents : <em>athlètes</em>, <em>événements</em>,
            <em> automobile</em>, <em>barber</em>. Chaque édition est publiée
            annuellement, triée comme un magazine, pensée pour durer plus que
            la saison.
          </p>
          <p>
            Direction artistique, cadrage, lumière, étalonnage. De bout en bout,
            pour des athlètes, des marques et des établissements qui veulent
            une image qui ne ressemble à rien d'autre.
          </p>

          <ul className="about__stats">
            <li>
              <strong>6+</strong>
              <span>années photo</span>
            </li>
            <li>
              <strong>2+</strong>
              <span>années vidéo</span>
            </li>
            <li>
              <strong>50+</strong>
              <span>projets livrés</span>
            </li>
          </ul>
        </motion.div>
      </section>

      <section id="contact">
        <h2 className="about__contact-title">
          Démarrons <em>un projet</em>
        </h2>

        <div className="about__contact-grid">
          <div className="about__contact-info">
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:enriqueidrlpro@gmail.com">enriqueidrlpro@gmail.com</a>
                </dd>
              </div>
              <div>
                <dt>Téléphone</dt>
                <dd>
                  <a href="tel:+33656661189">+33 6 56 66 11 89</a>
                </dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a
                    href="https://instagram.com/azashoots.fr"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @azashoots.fr
                  </a>
                </dd>
              </div>
              <div>
                <dt>Zone</dt>
                <dd>Hauts-de-France, Belgique, Europe</dd>
              </div>
            </dl>
          </div>

          <form
            className="about__form"
            action="mailto:enriqueidrlpro@gmail.com"
            method="POST"
            encType="text/plain"
          >
            <label className="about__field">
              <span>Nom</span>
              <input type="text" name="name" required autoComplete="name" />
            </label>
            <label className="about__field">
              <span>Email</span>
              <input type="email" name="email" required autoComplete="email" />
            </label>
            <label className="about__field">
              <span>Objet</span>
              <input type="text" name="subject" required />
            </label>
            <label className="about__field">
              <span>Projet</span>
              <textarea name="message" rows={4} required />
            </label>
            <button type="submit" className="about__submit">
              <span>Envoyer</span>
              <span className="about__submit-arrow">↗</span>
            </button>
          </form>
        </div>
      </section>
    </article>
  );
}
