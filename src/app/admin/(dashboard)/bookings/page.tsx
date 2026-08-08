import type { Metadata } from "next";
import { CalendarDays, Clock3, Mail, MonitorPlay, UserRound } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { upcomingBookings } from "@/features/bookings/data";

export const metadata: Metadata = {
  title: "Upcoming bookings",
};

export default function AdminBookingsPage() {
  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-[0.14em] text-primary uppercase">Schedule</p>
          <h1 className="mt-2 font-heading text-4xl font-semibold">Upcoming bookings</h1>
          <p className="mt-2 text-muted-foreground">A minimal view of confirmed future appointments.</p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm text-muted-foreground">
          <CalendarDays className="size-4 text-primary" aria-hidden="true" />
          {upcomingBookings.length} upcoming
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {upcomingBookings.map((booking) => (
          <Card key={booking.id} className="shadow-none">
            <CardContent className="grid gap-5 md:grid-cols-[1.1fr_1fr_auto] md:items-center">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                  <UserRound className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{booking.patientName}</p>
                    <Badge variant="secondary">{booking.status}</Badge>
                  </div>
                  <a
                    href={`mailto:${booking.patientEmail}`}
                    className="mt-1 inline-flex max-w-full items-center gap-1.5 truncate text-sm text-muted-foreground hover:text-foreground"
                  >
                    <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                    {booking.patientEmail}
                  </a>
                </div>
              </div>

              <div>
                <p className="font-medium">{booking.serviceName}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock3 className="size-3.5" aria-hidden="true" />
                  {booking.dateLabel} · {booking.timeLabel}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 md:block md:text-right">
                <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-xs font-medium">
                  <MonitorPlay className="size-3.5 text-primary" aria-hidden="true" />
                  {booking.format}
                </span>
                <p className="text-xs text-muted-foreground md:mt-2">{booking.id}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="mt-6 text-xs leading-5 text-muted-foreground">
        Preview data only. Supabase will become the source of truth when persistence is implemented.
      </p>
    </Container>
  );
}
