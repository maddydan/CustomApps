import type { Metadata } from "next";
import { CalendarCheck2, CircleCheckBig, Mail } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/shared/container";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Booking confirmed",
  description: "Your therapy appointment is confirmed.",
};

export default function BookingSuccessPage() {
  return (
    <Container className="grid min-h-[70svh] max-w-2xl place-items-center py-12">
      <div className="w-full text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-secondary text-primary">
          <CircleCheckBig className="size-8" aria-hidden="true" />
        </span>
        <p className="mt-6 text-sm font-semibold tracking-[0.14em] text-primary uppercase">Booking confirmed</p>
        <h1 className="mt-2 text-balance font-heading text-4xl font-semibold sm:text-5xl">Your time is reserved.</h1>
        <p className="mx-auto mt-4 max-w-lg text-balance leading-7 text-muted-foreground">
          Thank you. A confirmation with the appointment details and next steps is on its way to your email.
        </p>

        <Card className="mt-8 text-left shadow-none">
          <CardContent className="grid gap-5 py-2 sm:grid-cols-2">
            <div className="flex gap-3">
              <CalendarCheck2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-medium">Check your calendar</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">Your confirmation will include a calendar event.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="font-medium">Watch your inbox</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">Appointment details will be sent by email.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={cn(buttonVariants({ size: "lg" }), "h-11 rounded-full px-6")}>
            Return home
          </Link>
          <Link
            href="/book"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full px-6")}
          >
            Book another session
          </Link>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          This is a placeholder confirmation screen; no booking has been created yet.
        </p>
      </div>
    </Container>
  );
}
