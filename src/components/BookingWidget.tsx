'use client';
import { useState } from 'react';
import styles from './BookingWidget.module.css';

export default function BookingWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [serviceType, setServiceType] = useState('');

  const availableDates = [
    '2025-10-01',
    '2025-10-03',
    '2025-10-05',
    '2025-10-08',
    '2025-10-10',
    '2025-10-12',
    '2025-10-15',
    '2025-10-17',
  ];

  const availableTimes = [
    '10:00 AM',
    '11:00 AM',
    '1:00 PM',
    '2:00 PM',
    '3:00 PM',
    '4:00 PM',
    '5:00 PM',
    '6:00 PM',
  ];

  const services = [
    {
      id: 'consultation',
      name: 'Free Consultation',
      duration: '30 min',
      price: 'Free',
    },
    {
      id: 'small',
      name: 'Small Tattoo (2-4 inches)',
      duration: '1-2 hours',
      price: '$150-300',
    },
    {
      id: 'medium',
      name: 'Medium Tattoo (4-8 inches)',
      duration: '2-4 hours',
      price: '$300-600',
    },
    {
      id: 'large',
      name: 'Large Tattoo (8+ inches)',
      duration: '4-8 hours',
      price: '$600-1200',
    },
    {
      id: 'sleeve',
      name: 'Sleeve Session',
      duration: '6-8 hours',
      price: '$800-1500',
    },
    {
      id: 'coverup',
      name: 'Cover-up Consultation',
      duration: '45 min',
      price: '$50',
    },
  ];

  const handleBooking = () => {
    if (!selectedDate || !selectedTime || !serviceType) {
      alert('Please fill in all booking details');
      return;
    }

    const service = services.find((s) => s.id === serviceType);
    alert(
      `Booking confirmed!\n\nService: ${service?.name}\nDate: ${selectedDate}\nTime: ${selectedTime}\n\nYou'll receive a confirmation email shortly.`
    );

    // Reset form
    setSelectedDate('');
    setSelectedTime('');
    setServiceType('');
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Booking Button */}
      <button
        className={styles.floatingButton}
        onClick={() => setIsOpen(true)}
        aria-label="Book appointment"
      >
        📅
      </button>

      {/* Quick Booking Section */}
      <section className={styles.section} id="booking">
        <div className={styles.container}>
          <div className={styles.header}>
            <h2 className={styles.title}>Book Your Appointment</h2>
            <p className={styles.subtitle}>
              Ready to get started? Choose your service and preferred time slot
            </p>
          </div>

          <div className={styles.bookingGrid}>
            <div className={styles.quickBooking}>
              <h3 className={styles.cardTitle}>Quick Booking</h3>

              <div className={styles.serviceSelector}>
                <label className={styles.label}>Select Service:</label>
                <div className={styles.serviceGrid}>
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className={`${styles.serviceCard} ${
                        serviceType === service.id ? styles.selected : ''
                      }`}
                      onClick={() => setServiceType(service.id)}
                    >
                      <h4 className={styles.serviceName}>{service.name}</h4>
                      <div className={styles.serviceDetails}>
                        <span className={styles.duration}>
                          {service.duration}
                        </span>
                        <span className={styles.price}>{service.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.dateTimeSelector}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Preferred Date:</label>
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className={styles.select}
                  >
                    <option value="">Select a date</option>
                    {availableDates.map((date) => (
                      <option key={date} value={date}>
                        {new Date(date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>Preferred Time:</label>
                  <div className={styles.timeGrid}>
                    {availableTimes.map((time) => (
                      <button
                        key={time}
                        className={`${styles.timeSlot} ${
                          selectedTime === time ? styles.selected : ''
                        }`}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                className={styles.bookButton}
                onClick={handleBooking}
                disabled={!selectedDate || !selectedTime || !serviceType}
              >
                Book Appointment
              </button>
            </div>

            <div className={styles.bookingInfo}>
              <h3 className={styles.cardTitle}>Booking Information</h3>

              <div className={styles.infoSection}>
                <h4 className={styles.infoTitle}>📅 Availability</h4>
                <ul className={styles.infoList}>
                  <li>Tuesday - Saturday: 10 AM - 8 PM</li>
                  <li>Sunday: 12 PM - 6 PM</li>
                  <li>Closed Mondays</li>
                  <li>Evening appointments available</li>
                </ul>
              </div>

              <div className={styles.infoSection}>
                <h4 className={styles.infoTitle}>💳 Payment Policy</h4>
                <ul className={styles.infoList}>
                  <li>50% deposit required to secure booking</li>
                  <li>Remaining balance due at appointment</li>
                  <li>Cash, Card, Venmo accepted</li>
                  <li>Deposits are non-refundable</li>
                </ul>
              </div>

              <div className={styles.infoSection}>
                <h4 className={styles.infoTitle}>📋 What to Bring</h4>
                <ul className={styles.infoList}>
                  <li>Valid government-issued ID</li>
                  <li>Reference images (if applicable)</li>
                  <li>Comfortable clothing</li>
                  <li>Snacks and water for longer sessions</li>
                </ul>
              </div>

              <div className={styles.infoSection}>
                <h4 className={styles.infoTitle}>⚠️ Important Notes</h4>
                <ul className={styles.infoList}>
                  <li>Must be 18+ years old</li>
                  <li>No alcohol 24 hours before appointment</li>
                  <li>Eat a full meal beforehand</li>
                  <li>24-hour cancellation notice required</li>
                </ul>
              </div>

              <div className={styles.contactEmergency}>
                <h4 className={styles.infoTitle}>📞 Need Help?</h4>
                <p>
                  Call us at <strong>(555) 123-TATO</strong>
                </p>
                <p>
                  Text us at <strong>(555) 123-8286</strong>
                </p>
                <p>
                  Email: <strong>booking@tatoink.com</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {isOpen && (
        <div className={styles.modal} onClick={() => setIsOpen(false)}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
            <h3 className={styles.modalTitle}>Quick Booking</h3>

            <div className={styles.modalBooking}>
              {/* Same booking form as above, condensed for modal */}
              <div className={styles.serviceSelector}>
                <label className={styles.label}>Service:</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className={styles.select}
                >
                  <option value="">Select service</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} - {service.price}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Date:</label>
                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className={styles.select}
                >
                  <option value="">Select date</option>
                  {availableDates.map((date) => (
                    <option key={date} value={date}>
                      {new Date(date).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Time:</label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className={styles.select}
                >
                  <option value="">Select time</option>
                  {availableTimes.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>

              <button
                className={styles.bookButton}
                onClick={handleBooking}
                disabled={!selectedDate || !selectedTime || !serviceType}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
