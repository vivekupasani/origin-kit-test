import Cta02 from "@/components/originkit/cta-01";
import Faq01 from "@/components/originkit/faq-01";
import Features06 from "@/components/originkit/features-06";
import Footer03 from "@/components/originkit/footer-03";
import Hero15 from "@/components/originkit/hero-15";
import Hero37 from "@/components/originkit/hero-37";
import Pricing01 from "@/components/originkit/pricing-01";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero37 />
      <Features06 />
      <Pricing01 />
      <Cta02 />
      <Faq01/>
      <Footer03/>
    </div>
  );
}
