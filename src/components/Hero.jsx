import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroImage from '../assets/images/hero-chaat.png';

function Hero() {
  return (
    <section className="hero section-pad">
      <div className="hero-bg" />
      <div className="container hero-grid">
        <motion.div
          className="hero-content glass-panel"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="eyebrow">Indian street food catering</span>
          <h1>Welcome to United Chaat House</h1>
          <p>We do everything</p>
          <Link className="primary-btn" to="/contact">
            Contact Us
          </Link>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
        >
          <img src={heroImage} alt="Premium Indian chaat catering spread" />
          <div className="hero-badge glass-panel">
            <strong>Live Stations</strong>
            <span>Chaat, global bites, and outdoor catering.</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
