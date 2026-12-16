import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/home/Reveal";
import { Hero } from "@/components/home/Hero";
import { ServiceStack } from "@/components/v5/ServiceStack";
import { WorkRail } from "@/components/v5/WorkRail";
import { Process } from "@/components/v5/Process";
import { Industries } from "@/components/v5/Industries";
import { Reach } from "@/components/v5/Reach";
import { Timezones } from "@/components/home/Timezones";
import { Voices } from "@/components/home/Voices";
import { Faq } from "@/components/home/Faq";
import { Cta } from "@/components/home/Cta";
import { Insights } from "@/components/home/Insights";

export const metadata = pageMetadata({
  title: "OctanSoft | WordPress & SaaS Builds for Brands That Outgrew Templates",
  description:
    "OctanSoft is a Lahore studio building WordPress sites, custom web apps and SaaS for brands in the USA, UK, Canada and the UAE, and the white-label build team for agencies. Fixed price in writing.",
  path: "/",
});

// v5 homepage: see DESIGN-v5.md.
export default function HomePage() {
  return (
    <div className="v4 v5">
      <Reveal />
      <Hero />
      <WorkRail />
      <ServiceStack />
      <Process />
      <Industries />
      <Reach />
      <Timezones />
      <Voices />
      <Faq />
      <Insights />
      <Cta />
    </div>
  );
}
