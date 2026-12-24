import AmbientSpace from "@/components/AmbientSpace";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import ScrollTimeline from "@/components/ScrollTimeline";
import Features from "@/components/Features";
import Integrations from "@/components/Integrations";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-obsidian text-[#ECEEF2]">
      <AmbientSpace />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Stats />
        <ScrollTimeline />
        <Features />
        <Integrations />
        <Pricing />
        <Faq />
        <CtaBanner />
        <Footer />
      </div>
    </main>
  );
}
