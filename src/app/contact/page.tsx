import { connection } from "next/server";
import Link from "next/link";
import { Breadcrumbs, PageLead } from "@/components/shared/ui";
import { metadata as pageMetadata } from "@/config/site";
import { profile } from "@/content/profile";
import { contactConfig } from "@/features/contact/transport";
import { ContactForm } from "@/features/contact/contact-form";

export const metadata = pageMetadata(
  "Contact",
  "Contact Shakil Shaikh about software engineering roles, freelance projects and technical consultation.",
  "/contact",
);

export default async function Contact() {
  await connection();
  return (
    <section className="section alt">
      <div className="container-shell">
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <PageLead
          title="Get in Touch"
          description="Share a little about the opportunity, the team or the engineering problem you’re working on."
        />
        <div className="form-layout">
          <ContactForm ready={Boolean(contactConfig())} />
          <aside className="card pad stack self-start">
            <h2 className="!text-2xl">Connect with Shakil</h2>
            <p>
              {profile.location} · {profile.markets}
            </p>
            <div className="actions">
              <a href={profile.linkedin} className="button">
                LinkedIn
              </a>
              <a href={profile.github} className="button">
                GitHub
              </a>
            </div>
            <p className="text-sm">
              Your details are used to process and respond to your enquiry.{" "}
              <Link className="text-link" href="/privacy">
                Privacy information
              </Link>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
