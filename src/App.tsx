import IntroClean from "./components/IntroClean";
import WhatsAppButton from "./components/WhatsAppButton";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Process from "./components/Process";
import BeforeAfter from "./components/BeforeAfter";
import Zones from "./components/Zones";
import Testimonials from "./components/Testimonials";
import CtaFinal from "./components/CtaFinal";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <IntroClean />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <BeforeAfter />
        <Zones />
        <Testimonials />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
