import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Inside from "@/components/Inside";
import Challenge from "@/components/Challenge";
import Journey from "@/components/Journey";
import Timeline from "@/components/Timeline";
import Guide from "@/components/Guide";
import Highlights from "@/components/Highlights";
import Footer from "@/components/Footer";

export default function page() {
  return (
    <>
      <Navbar />
      <Hero />
            <Inside />
      <Challenge />
      <Journey />
      <Timeline />
      <Guide />
      <Highlights />
      <Footer />
    </>
  );
}
