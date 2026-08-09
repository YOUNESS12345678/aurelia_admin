import PortfolioCredit from "@/components/public/PortfolioCredit";
import Navbar from "@/components/public/Navbar";
import Hero from "@/components/public/Hero";
import TrustBar from "@/components/public/TrustBar";
import About from "@/components/public/About";
import Services from "@/components/public/Services";
import WhyChooseUs from "@/components/public/WhyChooseUs";
import Gallery from "@/components/public/Gallery";
import Testimonials from "@/components/public/Testimonials";
import Team from "@/components/public/Team";
import Technology from "@/components/public/Technology";
import Contact from "@/components/public/Contact";
import LocationMap from "@/components/public/LocationMap";
import Footer from "@/components/public/Footer";
import FloatingBookButton from "@/components/public/FloatingBookButton";

export default function Home() {
  return (
    <div className="bg-ivory font-sans text-charcoal antialiased">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Team />
        <Technology />
        <Contact />
        <LocationMap />
      </main>
      <Footer />
      <FloatingBookButton />
      <PortfolioCredit />
    </div>
  );
}
