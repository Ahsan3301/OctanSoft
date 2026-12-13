import { ogCard, ogContentType, ogSize } from "@/lib/og";
import { services } from "@/content/services";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "OctanSoft service — fixed price in writing, code you own.";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return ogCard({
    kicker: "services",
    title: service ? `${service.name}. ${service.outcome}` : "OctanSoft services",
    proof: "Fixed price in writing · staging link from day one",
  });
}
