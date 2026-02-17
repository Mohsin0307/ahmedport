import HeroSection from "./components/Hero";
import Navbar from "./components/Navbar";
import ServicesSection from "./components/Service";
import ContactSection from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
