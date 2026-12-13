import { ogCard, ogContentType, ogSize } from "@/lib/og";
import { caseStudies } from "@/content/work";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "OctanSoft case study — live client work.";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  return ogCard({
    kicker: study ? `case study — ${study.sector}` : "case study",
    title: study ? study.title : "OctanSoft case studies",
    proof: "Live client work — open it and check",
  });
}
