import styles from './Services.module.css';

interface Service {
  id: number;
  name: string;
  description: string;
  price: string;
  duration: string;
  emoji: string;
  features: string[];
}

const services: Service[] = [
  {
    id: 1,
    name: 'Custom Tattoo Design',
    description: 'Unique, personalized tattoo designs created just for you',
    price: 'Starting at $150',
    duration: '2-4 hours',
    emoji: '🎨',
    features: [
      'Original artwork',
      'Multiple revisions',
      'Size consultation',
      'Placement advice',
    ],
  },
  {
    id: 2,
    name: 'Traditional Tattoos',
    description: 'Classic American traditional style tattoos with bold lines',
    price: '$100-300',
    duration: '1-3 hours',
    emoji: '⚓',
    features: [
      'Bold outlines',
      'Solid colors',
      'Timeless designs',
      'Quick healing',
    ],
  },
  {
    id: 3,
    name: 'Realistic Portraits',
    description: 'Photorealistic portraits and detailed black & grey work',
    price: '$200-500',
    duration: '3-6 hours',
    emoji: '👤',
    features: [
      'Fine details',
      'Photorealism',
      'Shading expertise',
      'Memorial pieces',
    ],
  },
  {
    id: 4,
    name: 'Cover-Up Tattoos',
    description: 'Transform old tattoos into beautiful new artwork',
    price: '$150-400',
    duration: '2-5 hours',
    emoji: '🔄',
    features: [
      'Design consultation',
      'Color matching',
      'Creative solutions',
      'Before/after photos',
    ],
  },
  {
    id: 5,
    name: 'Touch-Up Sessions',
    description: 'Refresh and enhance your existing tattoos',
    price: '$75-150',
    duration: '1-2 hours',
    emoji: '✨',
    features: [
      'Color refresh',
      'Line work',
      'Free for my work',
      'Quick service',
    ],
  },
  {
    id: 6,
    name: 'Consultation',
    description: 'Discuss your tattoo ideas and get expert advice',
    price: 'Free',
    duration: '30 minutes',
    emoji: '💬',
    features: [
      'Design discussion',
      'Placement advice',
      'Pricing estimate',
      'No obligation',
    ],
  },
];

export default function Services() {
  return (
    <section className={styles.section} id="services">
      <div className={styles.container}>
        <h2 className={styles.title}>Tattoo Services</h2>
        <p className={styles.subtitle}>
          Professional tattoo services with attention to detail and artistic
          excellence
        </p>

        <div className={styles.grid}>
          {services.map((service) => (
            <div key={service.id} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>{service.emoji}</div>
              <h3 className={styles.serviceName}>{service.name}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>

              <div className={styles.serviceDetails}>
                <div className={styles.priceTime}>
                  <span className={styles.price}>{service.price}</span>
                  <span className={styles.duration}>{service.duration}</span>
                </div>

                <ul className={styles.features}>
                  {service.features.map((feature, index) => (
                    <li key={index} className={styles.feature}>
                      ✓ {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button className={styles.bookButton}>Book Service</button>
            </div>
          ))}
        </div>

        <div className={styles.additionalInfo}>
          <h3>Important Information</h3>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <h4>🕒 Hours</h4>
              <p>
                Tue-Sat: 10AM-8PM
                <br />
                Sunday: 12PM-6PM
                <br />
                Closed Mondays
              </p>
            </div>
            <div className={styles.infoCard}>
              <h4>💳 Payment</h4>
              <p>
                Cash, Card, Venmo
                <br />
                50% deposit required
                <br />
                Balance due at completion
              </p>
            </div>
            <div className={styles.infoCard}>
              <h4>📋 Preparation</h4>
              <p>
                Eat before your session
                <br />
                Stay hydrated
                <br />
                Avoid alcohol 24hrs prior
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
