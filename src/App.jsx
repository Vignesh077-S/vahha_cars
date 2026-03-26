import { motion } from 'framer-motion';
import { Phone, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';

const cars = [
  {
    name: 'Toyota Innova',
    image: '/toyota_innova.png',
  },
  {
    name: 'Hyundai Creta',
    image: '/hyundai_creta.png',
  },
  {
    name: 'Maruti Swift',
    image: '/maruti_swift.png',
  },
];

function CarCard({ name, image, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="car-card"
    >
      <img src={image} alt={name} />
      <div className="car-label">{name}</div>
    </motion.div>
  );
}

export default function App() {
  return (
    <div className="page-bg">
      <div className="overlay" />

      <motion.main
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="poster"
      >
        <div className="top-band" />
        <header className="header">
          <div>
            <p className="eyebrow">PREMIUM CAR RENTALS</p>
            <h1>VAHAA CARS</h1>
            <p className="subtitle">"Life is a Journey, Drive it Well"</p>
          </div>
          <div className="price-badge">
            <span>Starting</span>
            <strong>₹2000 / Day</strong>
            <small>₹10 / KM</small>
          </div>
        </header>

        <section className="cars-grid">
          {cars.map((car, index) => (
            <CarCard key={car.name} {...car} delay={0.1 + index * 0.12} />
          ))}
        </section>

        <section className="info-row">
          <div className="info-card highlight">
            <div className="services-line">Well Maintained • 24/7 Service • Friendly Support</div>
            <div className="services-line">Self Drive • With Driver • Daily Rental</div>
          </div>
          <div className="offer-badge">
            <ShieldCheck size={18} />
            <span>Best Price Guaranteed</span>
          </div>
        </section>

        <section className="contact-panel">
          <div className="contact-grid">
            <div className="contact-item">
              <Phone size={18} />
              <div>
                <div className="contact-label">Call Santhosh</div>
                <div className="contact-value">9342093427</div>
              </div>
            </div>
            <div className="contact-item">
              <MapPin size={18} />
              <div>
                <div className="contact-label">Available Area</div>
                <div className="contact-value">Hosur & Bangalore</div>
              </div>
            </div>
          </div>

          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="https://wa.me/919342093427"
            target="_blank"
            rel="noreferrer"
            className="whatsapp-btn"
          >
            <MessageCircle size={18} />
            Book Now on WhatsApp
          </motion.a>
        </section>
      </motion.main>
    </div>
  );
}
