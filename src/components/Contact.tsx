'use client';
import { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tattooType: '',
    size: '',
    placement: '',
    description: '',
    budget: '',
    timeline: '',
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert("Thank you for your inquiry! I'll get back to you within 24 hours.");
  };

  return (
    <section className={styles.section} id="contact">
      <div className={styles.container}>
        <h2 className={styles.title}>Get Your Tattoo Quote</h2>
        <p className={styles.subtitle}>
          Ready to bring your tattoo vision to life? Fill out the form below and
          I&apos;ll get back to you with a personalized quote.
        </p>

        <div className={styles.content}>
          <div className={styles.formContainer}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="name" className={styles.label}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="Your full name"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="email" className={styles.label}>
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={styles.input}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="phone" className={styles.label}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="tattooType" className={styles.label}>
                    Tattoo Style
                  </label>
                  <select
                    id="tattooType"
                    name="tattooType"
                    value={formData.tattooType}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="">Select a style</option>
                    <option value="traditional">Traditional</option>
                    <option value="realism">Realism</option>
                    <option value="geometric">Geometric</option>
                    <option value="tribal">Tribal</option>
                    <option value="watercolor">Watercolor</option>
                    <option value="blackwork">Blackwork</option>
                    <option value="coverup">Cover-up</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="size" className={styles.label}>
                    Approximate Size
                  </label>
                  <select
                    id="size"
                    name="size"
                    value={formData.size}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="">Select size</option>
                    <option value="small">Small (2-4 inches)</option>
                    <option value="medium">Medium (4-8 inches)</option>
                    <option value="large">Large (8-12 inches)</option>
                    <option value="xlarge">X-Large (12+ inches)</option>
                    <option value="sleeve">Sleeve</option>
                  </select>
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="placement" className={styles.label}>
                    Body Placement
                  </label>
                  <input
                    type="text"
                    id="placement"
                    name="placement"
                    value={formData.placement}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="e.g., forearm, shoulder, back"
                  />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="description" className={styles.label}>
                  Describe Your Tattoo Idea *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  className={styles.textarea}
                  placeholder="Tell me about your tattoo idea, any reference images you have, colors, style preferences, etc."
                  rows={4}
                ></textarea>
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="budget" className={styles.label}>
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="">Select budget</option>
                    <option value="under-200">Under $200</option>
                    <option value="200-500">$200 - $500</option>
                    <option value="500-1000">$500 - $1000</option>
                    <option value="1000-2000">$1000 - $2000</option>
                    <option value="over-2000">$2000+</option>
                  </select>
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="timeline" className={styles.label}>
                    Preferred Timeline
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="">Select timeline</option>
                    <option value="asap">ASAP</option>
                    <option value="1-2weeks">1-2 weeks</option>
                    <option value="1month">Within a month</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <button type="submit" className={styles.submitButton}>
                Send My Tattoo Request 🖋️
              </button>
            </form>
          </div>

          <div className={styles.contactInfo}>
            <h3 className={styles.infoTitle}>Contact Information</h3>

            <div className={styles.infoItem}>
              <span className={styles.icon}>📍</span>
              <div>
                <h4>Studio Location</h4>
                <p>
                  123 Ink Street
                  <br />
                  Tattoo City, TC 12345
                </p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon}>📞</span>
              <div>
                <h4>Phone</h4>
                <p>(555) 123-TATO</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon}>📧</span>
              <div>
                <h4>Email</h4>
                <p>artist@tatoink.com</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon}>📱</span>
              <div>
                <h4>Social Media</h4>
                <p>@tatoink_artist</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.icon}>🕒</span>
              <div>
                <h4>Hours</h4>
                <p>
                  Tue-Sat: 10AM-8PM
                  <br />
                  Sunday: 12PM-6PM
                  <br />
                  Closed Mondays
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
