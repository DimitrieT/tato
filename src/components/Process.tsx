import styles from './Process.module.css';

const processSteps = [
  {
    id: 1,
    title: 'Consultation',
    description:
      'We discuss your vision, placement, size, and style preferences. This is where your tattoo journey begins.',
    icon: '💬',
    duration: '30-60 min',
    details: [
      'Discuss design ideas and references',
      'Evaluate placement and sizing',
      'Estimate pricing and timeline',
      'Address any questions or concerns',
    ],
  },
  {
    id: 2,
    title: 'Design Creation',
    description:
      "I create a custom design based on our consultation. You'll receive sketches and revisions until it's perfect.",
    icon: '🎨',
    duration: '1-3 days',
    details: [
      'Initial sketch creation',
      'Design refinements and revisions',
      'Final artwork approval',
      'Stencil preparation',
    ],
  },
  {
    id: 3,
    title: 'Preparation',
    description:
      "Before your session, we prepare the workspace, review the design, and ensure you&apos;re comfortable and ready.",
    icon: '🧼',
    duration: '15-30 min',
    details: [
      'Sanitize and set up equipment',
      'Apply and position stencil',
      'Final size and placement check',
      'Review aftercare instructions',
    ],
  },
  {
    id: 4,
    title: 'Tattooing',
    description:
      'The main event! I carefully execute your design with precision, taking breaks as needed for your comfort.',
    icon: '🖋️',
    duration: '1-8+ hours',
    details: [
      'Outline creation',
      'Shading and detail work',
      'Color application (if applicable)',
      'Regular comfort breaks',
    ],
  },
  {
    id: 5,
    title: 'Aftercare',
    description:
      "Proper healing is crucial. I'll provide detailed aftercare instructions and follow-up support.",
    icon: '🏥',
    duration: '2-4 weeks',
    details: [
      'Immediate wound care',
      'Daily cleaning routine',
      'Healing progress monitoring',
      'Touch-up scheduling if needed',
    ],
  },
];

export default function Process() {
  return (
    <section className={styles.section} id="process">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>The Tattoo Process</h2>
          <p className={styles.subtitle}>
            From initial consultation to healed masterpiece, here&apos;s what you can
            expect during your tattoo journey
          </p>
        </div>

        <div className={styles.timeline}>
          {processSteps.map((step, index) => (
            <div key={step.id} className={styles.timelineItem}>
              <div className={styles.timelineConnector}>
                <div className={styles.stepNumber}>{step.id}</div>
                {index < processSteps.length - 1 && (
                  <div className={styles.line}></div>
                )}
              </div>

              <div className={styles.stepContent}>
                <div className={styles.stepHeader}>
                  <span className={styles.stepIcon}>{step.icon}</span>
                  <div className={styles.stepInfo}>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <span className={styles.duration}>{step.duration}</span>
                  </div>
                </div>

                <p className={styles.stepDescription}>{step.description}</p>

                <div className={styles.stepDetails}>
                  <h4>What&apos;s included:</h4>
                  <ul className={styles.detailsList}>
                    {step.details.map((detail, idx) => (
                      <li key={idx} className={styles.detailItem}>
                        ✓ {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.importantNotes}>
          <h3 className={styles.notesTitle}>Important Information</h3>
          <div className={styles.notesGrid}>
            <div className={styles.noteCard}>
              <span className={styles.noteIcon}>⏰</span>
              <h4>Booking Policy</h4>
              <p>
                A 50% deposit is required to secure your appointment. This goes
                toward your final payment.
              </p>
            </div>

            <div className={styles.noteCard}>
              <span className={styles.noteIcon}>🆔</span>
              <h4>Age Requirement</h4>
              <p>
                Must be 18+ with valid ID. No exceptions. Parental consent does
                not apply for minors.
              </p>
            </div>

            <div className={styles.noteCard}>
              <span className={styles.noteIcon}>🚫</span>
              <h4>Health Guidelines</h4>
              <p>
                No alcohol 24hrs prior. Eat a meal beforehand. Inform us of any
                medical conditions or medications.
              </p>
            </div>

            <div className={styles.noteCard}>
              <span className={styles.noteIcon}>🔄</span>
              <h4>Touch-up Policy</h4>
              <p>
                Free touch-ups within 6 months if you follow proper aftercare
                instructions.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.readySection}>
          <h3>Ready to Start Your Tattoo Journey?</h3>
          <p>
            Book your free consultation today and let&apos;s bring your vision to
            life!
          </p>
          <button className={styles.bookButton}>
            Schedule Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
