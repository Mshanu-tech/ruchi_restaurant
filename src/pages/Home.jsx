import Hero from "../components/Hero";
import About from "../components/About";
import SignatureDishes from "../components/SignatureDishes";
import Offers from "../components/Offers";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import CateringTeaser from "../components/CateringTeaser";
import FAQ from "../components/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <SignatureDishes />
      <Offers />
      <WhyChooseUs />
      <Testimonials />
      <CateringTeaser />
      <FAQ />
    </>
  );
}
