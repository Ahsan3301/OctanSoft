import { ogCard, ogContentType, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = ogContentType;
export const alt =
  "OctanSoft — websites, web apps and SaaS that actually ship. Six five-star Google reviews.";

export default function OpengraphImage() {
  return ogCard({
    kicker: "software & design studio",
    title: "Most sites lose the sale before the page finishes loading.",
    proof: "6 five-star Google reviews · 12 client sites live",
  });
}
