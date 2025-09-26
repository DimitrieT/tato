import styles from './AboutArtist.module.css';

export default function AboutArtist() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.imageContainer}>
            <div className={styles.artistImage}>
              <div className={styles.placeholder}>👨‍🎨</div>
              <div className={styles.experience}>
                <span className={styles.years}>8+</span>
                <span className={styles.label}>Years Experience</span>
              </div>
            </div>
          </div>

          <div className={styles.info}>
            <h2 className={styles.title}>Meet the Artist</h2>
            <h3 className={styles.name}>Alexandra Tato</h3>

            <p className={styles.bio}>
              With over 8 years of professional tattooing experience, I
              specialize in creating unique, custom artwork that tells your
              story. My passion for art began in childhood, and I&apos;ve spent years
              perfecting various tattoo styles from traditional American to
              photorealistic portraits.
            </p>

            <div className={styles.specialties}>
              <h4>Specialties:</h4>
              <ul>
                <li>🎨 Custom Design Creation</li>
                <li>🖤 Black & Grey Realism</li>
                <li>🌹 Traditional American</li>
                <li>📐 Geometric & Sacred Geometry</li>
                <li>🔄 Cover-up Transformations</li>
                <li>💀 Gothic & Dark Art</li>
              </ul>
            </div>

            <div className={styles.achievements}>
              <div className={styles.stat}>
                <span className={styles.number}>500+</span>
                <span className={styles.statLabel}>Happy Clients</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.number}>1000+</span>
                <span className={styles.statLabel}>Tattoos Created</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.number}>5</span>
                <span className={styles.statLabel}>Awards Won</span>
              </div>
            </div>

            <div className={styles.certifications}>
              <h4>Certifications & Training:</h4>
              <div className={styles.certList}>
                <span className={styles.cert}>
                  ✅ Bloodborne Pathogen Certified
                </span>
                <span className={styles.cert}>
                  ✅ First Aid & CPR Certified
                </span>
                <span className={styles.cert}>
                  ✅ Professional Tattoo License
                </span>
                <span className={styles.cert}>
                  ✅ Advanced Shading Techniques
                </span>
              </div>
            </div>

            <button className={styles.consultButton}>
              Book Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
