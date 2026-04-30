import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader.jsx';

function Contact() {
  return (
    <section className="section-pad contact-section">
      <div className="container contact-grid">
        <div>
          <SectionHeader
            eyebrow="Contact"
            title="Plan your next celebration"
            text="Tell us about your event and we will help create a menu guests remember."
          />

          <div className="contact-list glass-panel">
            <p>
              <strong>Address</strong>
              Main Rd Market, Block A, Mansarovar, Delhi
            </p>
            <p>
              <strong>Phone</strong>
              <a href="tel:+919311900000">+91-93119xxxxx</a>
            </p>
            <p>
              <strong>Email</strong>
              <a href="mailto:unitedchaathouse@gmail.com">unitedchaathouse@gmail.com</a>
            </p>
          </div>
        </div>

        <motion.form
          className="contact-form glass-panel"
          initial={{ opacity: 0, x: 26 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" placeholder="Tell us about the event" />
          </label>
          <button type="submit" className="primary-btn">
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;
