import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ToursSection from "@/components/ToursSection";
import DestinationsSection from "@/components/DestinationsSection";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ToursSection />
      <DestinationsSection />
      <AboutSection />
      <Testimonials />
      <BookingSection />
      <Footer />
    </main>
  );
}