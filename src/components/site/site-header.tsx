import { CalendarDays } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/shared/container";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/92 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-md"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-heading text-lg text-primary-foreground">
            W
          </span>
          <span className="truncate font-heading text-lg font-semibold tracking-tight">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex" aria-label="Primary">
          <Link href="/#approach" className="text-muted-foreground transition-colors hover:text-foreground">
            Approach
          </Link>
          <Link href="/#services" className="text-muted-foreground transition-colors hover:text-foreground">
            Services
          </Link>
          <Link href="/#about" className="text-muted-foreground transition-colors hover:text-foreground">
            About
          </Link>
        </nav>

        <Link
          href="/book"
          className={cn(buttonVariants({ size: "lg" }), "h-10 shrink-0 rounded-full px-4")}
        >
          <CalendarDays aria-hidden="true" />
          Book
        </Link>
      </Container>
    </header>
  );
}
