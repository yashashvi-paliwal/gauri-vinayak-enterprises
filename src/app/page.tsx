import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FoodCarousel from "@/components/FoodCarousel";
import Menu from "@/components/Menu";
import Preorder from "@/components/Preorder";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <FoodCarousel />
        <Menu />
        <Services />
        <Preorder />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
