'use client';
import { useState } from 'react';
import styles from './Gallery.module.css';

interface GalleryImage {
  id: number;
  title: string;
  category: string;
  emoji: string;
  description: string;
  artist: string;
  year: string;
  technique: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    title: 'Majestic Lion Portrait',
    category: 'Realism',
    emoji: '🦁',
    description:
      'Hyperrealistic lion portrait showcasing fine detail work and shading mastery',
    artist: 'Alexandra Tato',
    year: '2024',
    technique: 'Black & Grey Realism',
  },
  {
    id: 2,
    title: 'Sacred Mandala',
    category: 'Geometric',
    emoji: '🔯',
    description:
      'Intricate mandala design with perfect symmetry and spiritual symbolism',
    artist: 'Alexandra Tato',
    year: '2024',
    technique: 'Fine Line Work',
  },
  {
    id: 3,
    title: 'Rose & Skull Composition',
    category: 'Traditional',
    emoji: '🌹',
    description:
      'Classic American traditional piece with bold lines and vibrant colors',
    artist: 'Alexandra Tato',
    year: '2023',
    technique: 'Traditional American',
  },
  {
    id: 4,
    title: 'Watercolor Phoenix',
    category: 'Watercolor',
    emoji: '🔥',
    description: 'Vibrant phoenix rising with watercolor splash effects',
    artist: 'Alexandra Tato',
    year: '2024',
    technique: 'Watercolor Style',
  },
  {
    id: 5,
    title: 'Celtic Dragon Sleeve',
    category: 'Celtic',
    emoji: '🐉',
    description: 'Full sleeve Celtic dragon with intricate knotwork details',
    artist: 'Alexandra Tato',
    year: '2023',
    technique: 'Celtic Knotwork',
  },
  {
    id: 6,
    title: 'Biomechanical Arm',
    category: 'Biomechanical',
    emoji: '⚙️',
    description:
      'Futuristic biomechanical design blending organic and mechanical elements',
    artist: 'Alexandra Tato',
    year: '2024',
    technique: 'Bio-Mechanical',
  },
  {
    id: 7,
    title: 'Japanese Wave',
    category: 'Japanese',
    emoji: '🌊',
    description: "Traditional Japanese wave inspired by Hokusai's Great Wave",
    artist: 'Alexandra Tato',
    year: '2023',
    technique: 'Japanese Traditional',
  },
  {
    id: 8,
    title: 'Gothic Cathedral',
    category: 'Architecture',
    emoji: '🏰',
    description:
      'Detailed gothic cathedral with intricate architectural elements',
    artist: 'Alexandra Tato',
    year: '2024',
    technique: 'Fine Line Architecture',
  },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const categories = [
    'All',
    'Realism',
    'Traditional',
    'Geometric',
    'Watercolor',
    'Celtic',
    'Japanese',
    'Biomechanical',
    'Architecture',
  ];

  const filteredImages =
    selectedCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  return (
    <section className={styles.section} id="gallery">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Tattoo Gallery</h2>
          <p className={styles.subtitle}>
            Explore our extensive collection of custom tattoo artwork across
            various styles and techniques
          </p>
        </div>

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

        <div className={styles.gallery}>
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className={styles.galleryItem}
              onClick={() => setSelectedImage(image)}
            >
              <div className={styles.imageContainer}>
                <div className={styles.image}>
                  <span className={styles.emoji}>{image.emoji}</span>
                </div>
                <div className={styles.overlay}>
                  <h3 className={styles.imageTitle}>{image.title}</h3>
                  <p className={styles.imageDescription}>{image.description}</p>
                  <div className={styles.imageMeta}>
                    <span className={styles.technique}>{image.technique}</span>
                    <span className={styles.year}>{image.year}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div className={styles.modal} onClick={() => setSelectedImage(null)}>
            <div
              className={styles.modalContent}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className={styles.closeButton}
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>
              <div className={styles.modalImage}>
                <span className={styles.modalEmoji}>{selectedImage.emoji}</span>
              </div>
              <div className={styles.modalInfo}>
                <h3 className={styles.modalTitle}>{selectedImage.title}</h3>
                <p className={styles.modalDescription}>
                  {selectedImage.description}
                </p>
                <div className={styles.modalDetails}>
                  <div className={styles.detail}>
                    <strong>Artist:</strong> {selectedImage.artist}
                  </div>
                  <div className={styles.detail}>
                    <strong>Year:</strong> {selectedImage.year}
                  </div>
                  <div className={styles.detail}>
                    <strong>Technique:</strong> {selectedImage.technique}
                  </div>
                  <div className={styles.detail}>
                    <strong>Category:</strong> {selectedImage.category}
                  </div>
                </div>
                <button className={styles.inquireButton}>
                  Inquire About Similar Work
                </button>
              </div>
            </div>
          </div>
        )}

        <div className={styles.callToAction}>
          <h3>Want to see more of my work?</h3>
          <p>
            Follow me on social media for daily updates and behind-the-scenes
            content
          </p>
          <div className={styles.socialButtons}>
            <button className={styles.socialButton}>📱 Instagram</button>
            <button className={styles.socialButton}>📘 Facebook</button>
            <button className={styles.socialButton}>🎵 TikTok</button>
          </div>
        </div>
      </div>
    </section>
  );
}
