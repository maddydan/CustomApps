import { CalendarClock, CalendarDays, ExternalLink, LogOut } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

const navigation = [
  { href: "/admin/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/admin/availability", label: "Availability", icon: CalendarClock },
] as const;

export function AdminTopBar({ signOutAction }: { signOutAction: () => Promise<void> }) {
  return (
    <header className="border-b bg-card">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/admin/bookings" className="flex items-center gap-2.5 rounded-md">
          <span className="grid size-9 place-items-center rounded-full bg-primary font-heading text-lg text-primary-foreground">
            W
          </span>
          <span>
            <span className="block font-heading font-semibold leading-none">{siteConfig.name}</span>
            <span className="mt-1 block text-xs text-muted-foreground">Admin</span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:flex"
          >
            View site <ExternalLink className="size-3.5" aria-hidden="true" />
          </Link>
          <form action={signOutAction}>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <LogOut className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </form>
        </div>
      </Container>
    </header>
  );
}

export function AdminNavigation() {
  return (
    <>
      <nav className="hidden border-b bg-card md:block" aria-label="Admin">
        <Container className="flex items-center gap-2 py-2">
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </Container>
      </nav>

      <nav
        className="fixed inset-x-0 bottom-0 z-50 border-t bg-card/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden"
        aria-label="Admin"
      >
        <div className="mx-auto grid max-w-sm grid-cols-2 gap-2">
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
