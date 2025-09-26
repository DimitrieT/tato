'use client';
import { useState } from 'react';
import styles from './Testimonials.module.css';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
  tattooType: string;
  date: string;
  avatar: string;
  verified: boolean;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    location: 'New York, NY',
    rating: 5,
    review:
      'Alexandra is absolutely incredible! She turned my vague idea into the most beautiful rose sleeve I could have ever imagined. Her attention to detail is unmatched, and the healing process was smooth thanks to her excellent aftercare guidance.',
    tattooType: 'Rose Sleeve',
    date: '2 weeks ago',
    avatar: '👩‍🦰',
    verified: true,
  },
  {
    id: 2,
    name: 'Mike Chen',
    location: 'Los Angeles, CA',
    rating: 5,
    review:
      "I've been to several tattoo artists, but Alexandra is on another level. The geometric mandala she created for me is a true work of art. Professional, clean, and incredibly talented. Worth every penny!",
    tattooType: 'Geometric Mandala',
    date: '1 month ago',
    avatar: '👨‍💼',
    verified: true,
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    location: 'Miami, FL',
    rating: 5,
    review:
      'Alexandra did an amazing cover-up of an old tattoo I regretted. She completely transformed it into something beautiful. Her creativity and skill are outstanding. The whole experience was comfortable and professional.',
    tattooType: 'Cover-up Piece',
    date: '3 weeks ago',
    avatar: '👩‍🎨',
    verified: true,
  },
  {
    id: 4,
    name: 'James Wilson',
    location: 'Chicago, IL',
    rating: 5,
    review:
      "The portrait tattoo of my late father that Alexandra created is beyond words. The realism and emotion she captured is incredible. She's not just a tattoo artist, she's a true artist who happens to work on skin.",
    tattooType: 'Portrait Memorial',
    date: '2 months ago',
    avatar: '👨‍🦳',
    verified: true,
  },
  {
    id: 5,
    name: 'Lisa Park',
    location: 'Seattle, WA',
    rating: 5,
    review:
      "My watercolor phoenix is absolutely stunning! Alexandra's technique with color blending is phenomenal. She made me feel comfortable throughout the entire process and explained everything clearly.",
    tattooType: 'Watercolor Phoenix',
    date: '1 week ago',
    avatar: '👩‍💻',
    verified: true,
  },
  {
    id: 6,
    name: 'David Brown',
    location: 'Austin, TX',
    rating: 5,
    review:
      'This was my first tattoo and I was nervous, but Alexandra made the whole experience amazing. Her Japanese-style dragon is incredible and exactly what I envisioned. Highly recommend to anyone!',
    tattooType: 'Japanese Dragon',
    date: '5 days ago',
    avatar: '👨‍🔬',
    verified: true,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  // Auto-play functionality
  useState(() => {
    if (isAutoPlay) {
      const interval = setInterval(nextTestimonial, 5000);
      return () => clearInterval(interval);
    }
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={i < rating ? styles.starFilled : styles.starEmpty}
      >
        ⭐
      </span>
    ));
  };

  return (
    <section className={styles.section} id="testimonials">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>What My Clients Say</h2>
          <p className={styles.subtitle}>
            Don&apos;t just take my word for it - hear from satisfied clients who
            love their new tattoos
          </p>
        </div>

        <div className={styles.testimonialContainer}>
          <button
            className={styles.navButton + ' ' + styles.prevButton}
            onClick={prevTestimonial}
            aria-label="Previous testimonial"
          >
            ←
          </button>

          <div className={styles.testimonialCard}>
            <div className={styles.testimonialHeader}>
              <div className={styles.clientInfo}>
                <div className={styles.avatar}>
                  {testimonials[currentIndex].avatar}
                </div>
                <div className={styles.clientDetails}>
                  <h3 className={styles.clientName}>
                    {testimonials[currentIndex].name}
                    {testimonials[currentIndex].verified && (
                      <span className={styles.verified}>✓</span>
                    )}
                  </h3>
                  <p className={styles.clientLocation}>
                    {testimonials[currentIndex].location}
                  </p>
                  <div className={styles.rating}>
                    {renderStars(testimonials[currentIndex].rating)}
                  </div>
                </div>
              </div>
              <div className={styles.tattooInfo}>
                <span className={styles.tattooType}>
                  {testimonials[currentIndex].tattooType}
                </span>
                <span className={styles.date}>
                  {testimonials[currentIndex].date}
                </span>
              </div>
            </div>

            <blockquote className={styles.review}>
              &ldquo;{testimonials[currentIndex].review}&rdquo;
            </blockquote>
          </div>

          <button
            className={styles.navButton + ' ' + styles.nextButton}
            onClick={nextTestimonial}
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>

        <div className={styles.indicators}>
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`${styles.indicator} ${
                index === currentIndex ? styles.active : ''
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <div className={styles.controls}>
          <button
            className={styles.autoPlayButton}
            onClick={() => setIsAutoPlay(!isAutoPlay)}
          >
            {isAutoPlay ? '⏸️ Pause' : '▶️ Play'}
          </button>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>500+</span>
            <span className={styles.statLabel}>Happy Clients</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>5.0</span>
            <span className={styles.statLabel}>Average Rating</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>98%</span>
            <span className={styles.statLabel}>Satisfaction Rate</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>150+</span>
            <span className={styles.statLabel}>Five Star Reviews</span>
          </div>
        </div>

        <div className={styles.callToAction}>
          <h3>Ready to Join Our Happy Clients?</h3>
          <p>
            Book your consultation today and let&apos;s create your perfect tattoo!
          </p>
          <div className={styles.actionButtons}>
            <button className={styles.primaryButton}>Book Consultation</button>
            <button className={styles.secondaryButton}>
              View More Reviews
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
