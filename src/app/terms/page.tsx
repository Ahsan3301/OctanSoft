import Link from "next/link";
import { PageHero } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Terms of Use | OctanSoft",
  description:
    "Terms for using the OctanSoft website: acceptable use, intellectual property, project engagements, liability and governing law. Plain language.",
  path: "/terms/",
});

const toc = [
  ["using-this-site", "Using this site"],
  ["content-and-intellectual-property", "Content and intellectual property"],
  ["enquiries-and-quotes", "Enquiries and quotes"],
  ["project-engagements", "Project engagements"],
  ["accuracy", "Accuracy"],
  ["liability", "Liability"],
  ["links", "Links"],
  ["governing-law", "Governing law"],
  ["contact", "Contact"],
] as const;

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-display mt-12 scroll-mt-28 border-t border-[#d3dae5] pt-8 text-h3 text-[#27272b] first:mt-0 first:border-0 first:pt-0">
      {children}
    </h2>
  );
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-[1.0625rem] leading-[1.75] text-[#5d5c68]">{children}</p>;
}

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Terms of use", path: "/terms/" },
            ]),
          ],
        }}
      />
      <PageHero
        index="terms of use"
        title="The rules for this website."
        lead="Plain terms for browsing this site and starting a conversation with us. Project work itself is governed by the written scope we agree with each client."
      />
      <div className="bg-pale"><div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 sm:px-8 sm:py-[120px] lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="On this page">
            <p className="text-sm font-semibold text-[#27272b]">On this page</p>
            <ol className="mt-3 flex flex-col border-l border-[#d3dae5]">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-[#5d5c68] hover:border-[#3d9bff] hover:text-[#27272b]">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
      <article className="max-w-[68ch]">
        <p className="text-sm text-[#5d5c68]">Last updated: 12 December 2026</p>

        <H2 id="using-this-site">Using this site</H2>
        <P>
          You may browse this website, read our guides and contact us about
          work. You may not scrape the site at abusive volume, attempt to break
          its security, submit spam through the contact form, or misrepresent
          yourself as OctanSoft. We may restrict access for misuse.
        </P>

        <H2 id="content-and-intellectual-property">Content and intellectual property</H2>
        <P>
          The text, design and code of this website belong to OctanSoft unless
          stated otherwise. Client names, logos, screenshots and reviews appear
          with permission or as factual references to live work, and remain the
          property of their owners. You may quote short excerpts of our guides
          with attribution and a link. Republishing whole pages or designs
          requires written permission.
        </P>

        <H2 id="enquiries-and-quotes">Enquiries and quotes</H2>
        <P>
          Prices on this site are starting points. A binding price exists only
          in a written scope signed or accepted by both sides. Submitting the
          contact form creates no contract and no obligation on either side.
          Scoping calls are free and carry no obligation to proceed.
        </P>

        <H2 id="project-engagements">Project engagements</H2>
        <P>
          Paid work runs under a written scope covering deliverables, timeline,
          price, payment milestones and ownership. Unless a scope says
          otherwise: clients own the code, designs and repository from the
          first commit; invoices are payable against milestones; a 30-day fix
          window follows launch; and either side may pause or end a retainer
          with 30 days&rsquo; notice. Where a scope and these terms conflict, the
          scope wins.
        </P>

        <H2 id="accuracy">Accuracy</H2>
        <P>
          We work to keep this site accurate, and client results are described
          only where they can be verified. Even so, content is provided for
          general information. Timelines and prices for your project come from
          your written scope, not from a web page.
        </P>

        <H2 id="liability">Liability</H2>
        <P>
          To the extent the law allows, OctanSoft is not liable for losses
          arising from reliance on this website&rsquo;s general content, or from
          downtime of third-party services this site links to. Nothing in
          these terms limits liability for fraud, or for death or personal
          injury caused by negligence, or any liability that cannot lawfully
          be limited. Liability under a project scope is governed by that
          scope.
        </P>

        <H2 id="links">Links</H2>
        <P>
          This site links to live client websites and social profiles. Those
          sites have their own terms and privacy policies. A link is a
          reference, not an endorsement of everything on the destination.
        </P>

        <H2 id="governing-law">Governing law</H2>
        <P>
          These terms are governed by the laws of Pakistan. Project scopes may
          specify a different governing law by agreement. Disputes will first
          be handled by good-faith discussion; we would rather fix a problem
          than argue about it.
        </P>

        <H2 id="contact">Contact</H2>
        <P>
          Questions about these terms:{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-[#1a4fb0] underline underline-offset-4 hover:text-[#00174d]">{site.email}</a>{" "}
          or the{" "}
          <Link href="/contact/" className="font-medium text-[#1a4fb0] underline underline-offset-4 hover:text-[#00174d]">
            contact page
          </Link>
          .
        </P>
      </article>
      </div></div>
    </>
  );
}
