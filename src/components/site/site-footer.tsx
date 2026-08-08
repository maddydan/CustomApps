import Link from "next/link";

import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t bg-card/50 py-8">
      <Container className="flex flex-col gap-6 text-sm sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-heading text-lg font-semibold">{siteConfig.name}</p>
          <p className="mt-1 text-muted-foreground">
            {siteConfig.therapist.name}, {siteConfig.therapist.credentials} · {siteConfig.contact.location}
          </p>
          <p className="mt-3 max-w-xl text-xs leading-5 text-muted-foreground">
            This website is an MVP preview. If you are in crisis, call or text 988 in the United States.
          </p>
        </div>
        <div className="flex items-center gap-5 text-muted-foreground">
          <a href={`mailto:${siteConfig.contact.email}`} className="transition-colors hover:text-foreground">
            Contact
          </a>
          <Link href="/admin" className="transition-colors hover:text-foreground">
            Admin sign in
          </Link>
        </div>
      </Container>
    </footer>
  );
}
