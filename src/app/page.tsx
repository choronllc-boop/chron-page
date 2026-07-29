import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { Platform } from "@/components/sections/Platform";
import { Testimonial } from "@/components/sections/Testimonial";
import { HumanInTheLoop } from "@/components/sections/HumanInTheLoop";
import { Integrations } from "@/components/sections/Integrations";
import { Resources } from "@/components/sections/Resources";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <Platform />
      <Testimonial />
      <HumanInTheLoop />
      <Integrations />
      <Resources />
      <FinalCta />
    </>
  );
}
