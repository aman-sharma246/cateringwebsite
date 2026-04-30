import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader.jsx';

function Testimonials() {
  return (
    <section className="section-pad testimonials-section">
      <div className="container">
        <SectionHeader
          eyebrow="Testimonials"
          title="What Our Clients Say About Us"
        />

        <motion.article
          className="testimonial-card glass-panel"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p>"Excellent show for an event, everyone loved the food..."</p>
          <div>
            <strong>Manish Sharma</strong>
            <span>Executive Chef</span>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

export default Testimonials;
