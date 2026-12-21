import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageLead } from "@/components/shared/ui";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-shell">
        <PageLead
          title="Page Not Found"
          description="The requested page is unavailable. Visit the homepage or browse the project case studies."
        />
        <div className="actions">
          <Button asChild variant="primary">
            <Link href="/">Go Home</Link>
          </Button>
          <Button asChild>
            <Link href="/projects">View Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
