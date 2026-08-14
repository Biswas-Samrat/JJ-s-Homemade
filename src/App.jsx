import React from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/home/Hero";
import TrustBar from "./components/home/TrustBar";
import FeaturedBakes from "./components/home/FeaturedBakes";
import WhyJJs from "./components/home/WhyJJs";
import PriceList from "./components/home/PriceList";
import Testimonials from "./components/home/Testimonials";
import InstagramGallery from "./components/home/InstagramGallery";
import ContactCTA from "./components/home/ContactCTA";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#d6a48d] text-[#2d1d16]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <FeaturedBakes />
        <WhyJJs />
        <PriceList />
        <Testimonials />
        <InstagramGallery />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
