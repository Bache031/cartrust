import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import WhyMekka from "@/components/WhyMekka";
import Testimonials from "@/components/Testimonials";
import SavingsCounter from "@/components/SavingsCounter";
import Workshops from "@/components/Workshops";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <HowItWorks />
        <WhyMekka />
        <Testimonials />
        <SavingsCounter />
        <Workshops />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
