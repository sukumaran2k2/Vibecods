import Navbar        from './components/Navbar';
import Hero          from './components/Hero';
import About         from './components/About';
import Services      from './components/Services';
import Projects      from './components/Projects';
import Skills        from './components/Skills';
import Testimonials  from './components/Testimonials';
import Blog          from './components/Blog';
import Contact       from './components/Contact';
import Footer        from './components/Footer';
import ScrollReveal  from './components/ScrollReveal';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <ScrollReveal />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
