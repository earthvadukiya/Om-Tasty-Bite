import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Specialties from "@/components/Specialties";
import Gallery from "@/components/Gallery";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative">
        <Header />
        <Hero />
        <About />
        <Specialties />
        <Gallery />
        <MapSection />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
