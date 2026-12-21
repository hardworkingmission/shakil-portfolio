import { Breadcrumbs, PageLead } from "@/components/shared/ui";
import { metadata as pageMetadata } from "@/config/site";

export const metadata = pageMetadata(
  "Privacy",
  "How the portfolio handles messages, theme preferences and optional analytics.",
  "/privacy",
);

export default function Privacy() {
  const analytics = process.env.NEXT_PUBLIC_ANALYTICS === "true";
  return (
    <section className="section">
      <div className="container-shell">
        <Breadcrumbs items={[{ label: "Privacy" }]} />
        <PageLead title="Privacy" />
        <div className="prose">
          <h2>Contact messages</h2>
          <p>
            The contact form collects your name, email address, subject,
            opportunity type and message to handle your enquiry. When delivery
            is configured, Resend processes the email and the message is
            retained in the recipient’s inbox. Enter only the information needed
            to describe your enquiry.
          </p>
          <h2>Abuse protection</h2>
          <p>
            Submitting the form can create temporary rate-limit counters in a
            shared Redis service. The counter identifier derived from your email
            address is keyed and expires with the rate-limit data.
          </p>
          <h2>Theme preference</h2>
          <p>
            Your browser stores your light or dark theme preference locally.
          </p>
          <h2>Analytics</h2>
          <p>
            {analytics
              ? "Vercel Web Analytics and Speed Insights measure page visits and performance. Contact form fields are not included in analytics events."
              : "Web Analytics and Speed Insights are disabled on this build."}
          </p>
          <h2>External services</h2>
          <p>
            Links to GitHub and LinkedIn take you to services with their own
            privacy policies.
          </p>
        </div>
      </div>
    </section>
  );
}
