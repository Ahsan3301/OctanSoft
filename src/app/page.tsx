import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/home/Reveal";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { WorkBand } from "@/components/home/WorkBand";
import { Timezones } from "@/components/home/Timezones";
import { BuildRoom } from "@/components/home/BuildRoom";
import { Voices } from "@/components/home/Voices";
import { Audiences } from "@/components/home/Audiences";
import { Numbers } from "@/components/home/Numbers";
import { Faq } from "@/components/home/Faq";
import { Cta } from "@/components/home/Cta";
import { Insights } from "@/components/home/Insights";

export const metadata = pageMetadata({
  title: "OctanSoft | WordPress & SaaS Builds for Brands That Outgrew Templates",
  description:
    "OctanSoft is a Lahore studio building WordPress sites, custom web apps and SaaS for brands in the US, UK, Europe and the Gulf, and the white-label build team for agencies. Fixed price in writing.",
  path: "/",
});

// v4 homepage: twelve sections, ported from public/concepts/v4-home.html.
export default function HomePage() {
  return (
    <div className="v4">
      <Reveal />
      <Hero />
      <Services />
      <WorkBand />
      <Timezones />
      <BuildRoom />
      <Voices />
      <Audiences />
      <Numbers />
      <Faq />
      <Cta />
      <Insights />
    </div>
  );
}
