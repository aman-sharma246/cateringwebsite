import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader.jsx';
import galleryItems from '../data/gallery.json';
import chaatCounter from '../assets/images/gallery-chaat-counter.png';
import streetFood from '../assets/images/gallery-street-food.png';
import weddingBuffet from '../assets/images/gallery-wedding-buffet.png';
import dessert from '../assets/images/gallery-dessert.png';
import liveStation from '../assets/images/gallery-live-station.png';

const galleryImages = {
  'gallery-chaat-counter.png': chaatCounter,
  'gallery-street-food.png': streetFood,
  'gallery-wedding-buffet.png': weddingBuffet,
  'gallery-dessert.png': dessert,
  'gallery-live-station.png': liveStation,
};

function Gallery() {
  return (
    <section className="section-pad gallery-section">
      <div className="container">
        <SectionHeader
          eyebrow="Gallery"
          title="Food and event moments"
          text="A modern glimpse into colourful live counters, premium plating, and event-ready catering setups."
        />

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <motion.figure
              className={`gallery-card ${item.size}`}
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: 'easeOut' }}
            >
              <img src={galleryImages[item.image]} alt={item.alt} />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
