import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = ogContentType;
export const alt =
  "OctanSoft — websites, web apps and SaaS that actually ship. Rated 4.6 on Google.";

export default function OpengraphImage() {
  return ogCard({
    kicker: "software & design studio",
    title: "Most sites lose the sale before the page finishes loading.",
    proof: "Rated 4.6 on Google · live client sites",
  });
}
