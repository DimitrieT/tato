'use client';
import { useState } from 'react';
import styles from './Portfolio.module.css';

interface TattooWork {
  id: number;
  title: string;
  category: string;
  imageAlt: string;
  emoji: string;
  description: string;
}

const portfolioItems: TattooWork[] = [
  {
    id: 1,
    title: 'Dragon Sleeve',
    category: 'Traditional',
    imageAlt: 'Traditional dragon sleeve tattoo',
    emoji: '🐉',
    description: 'Full sleeve traditional dragon design',
  },
  {
    id: 2,
    title: 'Rose Portrait',
    category: 'Realism',
    imageAlt: 'Realistic rose tattoo',
    emoji: '🌹',
    description: 'Photorealistic rose with fine details',
  },
  {
    id: 3,
    title: 'Geometric Wolf',
    category: 'Geometric',
    imageAlt: 'Geometric wolf tattoo design',
    emoji: '🐺',
    description: 'Modern geometric wolf design',
  },
  {
    id: 4,
    title: 'Tribal Phoenix',
    category: 'Tribal',
    imageAlt: 'Tribal phoenix tattoo',
    emoji: '🔥',
    description: 'Bold tribal phoenix rising',
  },
  {
    id: 5,
    title: 'Watercolor Butterfly',
    category: 'Watercolor',
    imageAlt: 'Watercolor butterfly tattoo',
    emoji: '🦋',
    description: 'Vibrant watercolor butterfly',
  },
  {
    id: 6,
    title: 'Skull & Roses',
    category: 'Traditional',
    imageAlt: 'Traditional skull and roses tattoo',
    emoji: '💀',
    description: 'Classic skull with rose accents',
  },
  {
    id: 7,
    title: 'Lion Portrait',
    category: 'Realism',
    imageAlt: 'Realistic lion portrait tattoo',
    emoji: '🦁',
    description: 'Majestic lion portrait in black & grey',
  },
  {
    id: 8,
    title: 'Sacred Geometry',
    category: 'Geometric',
    imageAlt: 'Sacred geometry tattoo design',
    emoji: '🔯',
    description: 'Intricate sacred geometry pattern',
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Traditional',
    'Realism',
    'Geometric',
    'Tribal',
    'Watercolor',
  ];

  const filteredItems =
    selectedCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <section className={styles.section} id="portfolio">
      <div className={styles.container}>
        <h2 className={styles.title}>My Tattoo Portfolio</h2>
        <p className={styles.subtitle}>
          Explore my latest work across various tattoo styles and techniques
        </p>

        <div className={styles.filters}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.filterButton} ${
                selectedCategory === category ? styles.active : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredItems.map((item) => (
            <div key={item.id} className={styles.portfolioCard}>
              <div className={styles.imageContainer}>
                <div className={styles.placeholderImage}>
                  <span className={styles.emoji}>{item.emoji}</span>
                </div>
                <div className={styles.overlay}>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemDescription}>{item.description}</p>
                  <span className={styles.category}>{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.callToAction}>
          <p>
            Like what you see? Let&apos;s create something amazing together!
          </p>
          <button className={styles.contactButton}>Get a Quote</button>
        </div>
      </div>
    </section>
  );
}
