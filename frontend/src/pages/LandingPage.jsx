import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HeroFeatureStrip from "../components/HeroFeatureStrip";
import About from "../components/About";
import Features from "../components/Features";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <HeroFeatureStrip />
        <Features />
        <About />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default LandingPage;