import "@/App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyChoose from "./components/WhyChoose";
import About from "./components/About";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import CTABanner from "./components/CTABanner";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#F9F9F8]">
      <Header />
      <Hero />
      <WhyChoose />
      <About />
      <Pricing />
      <Testimonials />
      <CTABanner />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
