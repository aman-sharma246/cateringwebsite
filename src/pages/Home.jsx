import Hero from '../components/Hero.jsx';
import Services from '../components/Services.jsx';
import About from '../components/About.jsx';
import Gallery from '../components/Gallery.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Contact from '../components/Contact.jsx';

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Testimonials />
      <Contact />
    </>
  );
}

export default Home;
