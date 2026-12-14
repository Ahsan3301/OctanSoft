import Link from "next/link";
import { PageHero } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Privacy Policy | OctanSoft",
  description:
    "How OctanSoft handles your data: what the contact form collects, how analytics are used, cookies, retention and your rights. Plain language, no sale of data.",
  path: "/privacy/",
});

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display mt-10 text-h3 font-bold">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 leading-relaxed text-slate">{children}</p>;
}

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Privacy policy", path: "/privacy/" },
            ]),
          ],
        }}
      />
      <PageHero
        index="privacy policy"
        title="Your data, handled plainly."
        lead="This site exists to win work, not to harvest data. Below is exactly what we collect, why, and what we never do with it."
      />
      <article className="mx-auto max-w-3xl px-5 py-16 sm:px-10">
        <p className="font-mono text-sm text-slate">Last updated: 12 December 2026</p>

        <H2>Who we are</H2>
        <P>
          OctanSoft is a software and design studio based in {site.address}.
          For privacy questions, write to{" "}
          <a href={`mailto:${site.email}`} className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">{site.email}</a>.
        </P>

        <H2>What we collect</H2>
        <P>
          <strong className="text-cream">Contact form.</strong> When you use the
          contact form we receive your name, email address, company (if you
          provide it), project type, budget range and message. We use this only
          to reply to your enquiry and, if we work together, to run the project.
        </P>
        <P>
          <strong className="text-cream">Email and WhatsApp.</strong> Messages you
          send us directly are stored in our mailbox and chat history so we can
          answer and keep a record of agreed work.
        </P>
        <P>
          <strong className="text-cream">Technical logs.</strong> Our hosting
          provider (Cloudflare) records standard request logs such as IP
          address, browser type and pages requested, for security and
          reliability. Form submissions may record the country of the request
          for spam control.
        </P>

        <H2>Analytics and cookies</H2>
        <P>
          We use privacy-respecting, aggregate analytics to understand which
          pages are visited. We do not use advertising trackers, and we do not
          build profiles of individual visitors. This site sets no marketing
          cookies. Essential technical cookies may be set by our hosting or
          spam-protection provider to keep the site secure and the form
          working.
        </P>

        <H2>What we never do</H2>
        <P>
          We do not sell personal data. We do not rent mailing lists. We do not
          add contact-form enquiries to a newsletter without your separate
          consent. Client work under NDA is never published without permission.
        </P>

        <H2>Processors we use</H2>
        <P>
          Cloudflare (hosting and security), and an email delivery provider for
          contact-form notifications. Each processes data only to provide its
          service to us. Where a project needs additional tools, we agree them
          with the client in writing.
        </P>

        <H2>Retention</H2>
        <P>
          Enquiries that do not become projects are kept for up to 12 months so
          we can answer follow-ups, then deleted. Project records are kept for
          the life of the working relationship and as required for accounting.
          You can ask for earlier deletion at any time.
        </P>

        <H2>Your rights</H2>
        <P>
          You may ask what personal data we hold about you, ask for corrections,
          and ask for deletion. Write to{" "}
          <a href={`mailto:${site.email}`} className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">{site.email}</a>{" "}
          and we will respond within 30 days. If you are in the UK or EU and
          believe we have mishandled your data, you may complain to your local
          data protection authority, though we would appreciate the chance to
          fix it first.
        </P>

        <H2>Changes</H2>
        <P>
          If this policy changes, the date at the top changes with it.
          Significant changes affecting enquiry data will be noted on this page.
        </P>

        <p className="mt-12 border-t border-line pt-6 leading-relaxed text-slate">
          Questions about this policy?{" "}
          <Link href="/contact/" className="inline-block py-2 font-medium text-cream underline decoration-signal decoration-2 underline-offset-4 hover:text-white">
            Contact us
          </Link>
          .
        </p>
      </article>
    </>
  );
}
