import Navbar from "@/components/Navbar";
import HeroPicnic from "@/components/HeroPicnic";
import ToolsSection from "@/components/ToolsSection";
import WorkSection from "@/components/WorkSection";
import ContactFooter from "@/components/ContactFooter";

// This is your whole one-page portfolio.
// The sections render top-to-bottom in this order.
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroPicnic />
        <ToolsSection />
        <WorkSection />
      </main>
      <ContactFooter />
    </>
  );
}
