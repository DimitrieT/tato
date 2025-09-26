import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Professional Tattoo Artist</h2>
          <p className={styles.subtitle}>
            Creating unique, custom tattoos with precision and artistry.
            Transform your vision into stunning body art that tells your story.
          </p>
          <div className={styles.buttons}>
            <button className={styles.primaryButton}>Book Consultation</button>
            <button className={styles.secondaryButton}>View Portfolio</button>
          </div>
        </div>
        <div className={styles.imageSection}>
          <div className={styles.tattooEmoji}>🖋️</div>
        </div>
      </div>
    </section>
  );
}
