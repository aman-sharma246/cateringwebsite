import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader.jsx';
import categories from '../data/categories.json';
import birthday from '../assets/images/service-birthday.png';
import wedding from '../assets/images/service-wedding.png';
import cocktails from '../assets/images/service-cocktails.png';
import mehendi from '../assets/images/service-mehendi.png';
import parties from '../assets/images/service-house-parties.png';
import corporates from '../assets/images/service-corporates.png';

const categoryImages = {
  'service-birthday.png': birthday,
  'service-wedding.png': wedding,
  'service-cocktails.png': cocktails,
  'service-mehendi.png': mehendi,
  'service-house-parties.png': parties,
  'service-corporates.png': corporates,
};

function Services() {
  return (
    <section className="section-pad services-section">
      <div className="container">
        <SectionHeader
          eyebrow="Occasions"
          title="Catering for every celebration"
          text="Premium chaat counters, live stations, and curated menus for intimate gatherings and grand events."
        />

        <div className="service-grid">
          {categories.map((category, index) => (
            <motion.article
              className="service-card glass-panel"
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
              whileHover={{ y: -8 }}
            >
              <img src={categoryImages[category.image]} alt="" aria-hidden="true" />
              <h3>{category.title}</h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
