'use client';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <h1>🖋️ TATO INK</h1>
        </div>
        <nav className={styles.nav}>
          <a href="#about" className={styles.navLink}>
            About
          </a>
          <a href="#portfolio" className={styles.navLink}>
            Portfolio
          </a>
          <a href="#gallery" className={styles.navLink}>
            Gallery
          </a>
          <a href="#services" className={styles.navLink}>
            Services
          </a>
          <a href="#process" className={styles.navLink}>
            Process
          </a>
          <a href="#testimonials" className={styles.navLink}>
            Reviews
          </a>
          <a href="#contact" className={styles.navLink}>
            Contact
          </a>
          <button className={styles.bookButton}>📅 Book Now</button>
        </nav>
      </div>
    </header>
  );
}
