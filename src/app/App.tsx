import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Products } from "./components/Products";
import { Gallery } from "./components/Gallery";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <Hero />
      <Features />
      <Products />
      <Gallery />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
