"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageLead } from "@/components/shared/ui";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="section">
      <div className="container-shell">
        <PageLead
          title="This page could not load"
          description="Try again or return to the homepage."
        />
        <div className="actions">
          <Button type="button" variant="primary" onClick={reset}>
            Try Again
          </Button>
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
