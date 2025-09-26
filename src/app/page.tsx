import styles from './page.module.css';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import AboutArtist from '@/components/AboutArtist';
import Portfolio from '@/components/Portfolio';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Process from '@/components/Process';
import Gallery from '@/components/Gallery';
import BookingWidget from '@/components/BookingWidget';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <Hero />
        <AboutArtist />
        <Portfolio />
        <Gallery />
        <Services />
        <Process />
        <Testimonials />
        <BookingWidget />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
