import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader.jsx';

function About() {
  return (
    <section className="section-pad about-section">
      <div className="container about-grid">
        <SectionHeader
          eyebrow="Our story"
          title="A Few Words About Us"
          text="United Chaat House brings the theatre of Indian street food to weddings, parties, corporate events, and private celebrations."
        />

        <motion.div
          className="about-copy glass-panel"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p>
            We create Indian street food inspired catering experiences with a wide menu that
            also includes Asian, Italian, and Mexican favourites. From crisp golgappas and
            chaats to modern live stations, every setup is designed to feel fresh, generous,
            and memorable.
          </p>
          <p>
            Our mission is simple: deliver quality food, thoughtful service, and the kind of
            event experience guests keep talking about long after the last plate is cleared.
          </p>
          <div className="about-stats">
            <span>
              <strong>6</strong>
              Event Categories
            </span>
            <span>
              <strong>4</strong>
              Cuisine Styles
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
