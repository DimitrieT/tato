import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>🖋️ TATO INK</h3>
          <p className={styles.description}>
            Professional tattoo artistry with a passion for creating unique,
            meaningful body art that tells your story.
          </p>
        </div>

        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Quick Links</h4>
          <ul className={styles.linkList}>
            <li>
              <a href="#portfolio" className={styles.link}>
                Portfolio
              </a>
            </li>
            <li>
              <a href="#services" className={styles.link}>
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className={styles.link}>
                Contact
              </a>
            </li>
            <li>
              <a href="#booking" className={styles.link}>
                Booking
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Tattoo Styles</h4>
          <ul className={styles.linkList}>
            <li>
              <a href="#traditional" className={styles.link}>
                Traditional
              </a>
            </li>
            <li>
              <a href="#realism" className={styles.link}>
                Realism
              </a>
            </li>
            <li>
              <a href="#geometric" className={styles.link}>
                Geometric
              </a>
            </li>
            <li>
              <a href="#coverups" className={styles.link}>
                Cover-ups
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Contact Info</h4>
          <div className={styles.contact}>
            <p>📞 (555) 123-TATO</p>
            <p>📧 artist@tatoink.com</p>
            <p>
              📍 123 Ink Street
              <br />
              Tattoo City, TC 12345
            </p>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.container}>
          <p className={styles.copyright}>
            © 2025 TATO INK. All rights reserved. Made with 🖋️ and ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
