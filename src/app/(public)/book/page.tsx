import type { Metadata } from "next";
import { ArrowLeft, CalendarDays, Clock3, CreditCard, Info, LockKeyhole } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { services } from "@/features/services/data";
import { formatCurrency } from "@/lib/format";

export const metadata: Metadata = {
  title: "Book a session",
  description: "Choose a therapy service and an available appointment time.",
};

const timeSlots = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"] as const;

export default function BookPage() {
  const selectedService = services[0];

  return (
    <Container className="max-w-5xl py-8 sm:py-12">
      <Link href="/" className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to home
      </Link>

      <div className="mt-7 max-w-2xl">
        <p className="text-sm font-semibold tracking-[0.14em] text-primary uppercase">Book a session</p>
        <h1 className="mt-2 text-balance font-heading text-4xl font-semibold sm:text-5xl">Find a time that works for you.</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          No account needed. Choose a service and time, then enter only the details needed to confirm your booking.
        </p>
      </div>

      <ol className="mt-8 grid grid-cols-3 gap-2" aria-label="Booking steps">
        {[
          ["1", "Service"],
          ["2", "Time"],
          ["3", "Details"],
        ].map(([number, label]) => (
          <li key={number} className="border-t-2 border-primary pt-3 text-xs sm:text-sm">
            <span className="mr-1 text-muted-foreground">{number}.</span> {label}
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">1. Choose a service</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              {services.map((service, index) => (
                <div key={service.id}>
                  <input
                    className="peer sr-only"
                    type="radio"
                    name="service"
                    id={service.id}
                    defaultChecked={index === 0}
                  />
                  <label
                    htmlFor={service.id}
                    className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border bg-background p-4 transition-colors hover:bg-muted/50 peer-checked:border-primary peer-checked:bg-secondary/50"
                  >
                    <span>
                      <span className="block font-medium">{service.name}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {service.durationMinutes} min · {service.format}
                      </span>
                    </span>
                    <span className="shrink-0 font-heading font-semibold">{formatCurrency(service.priceCents)}</span>
                  </label>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">2. Choose a date and time</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <label htmlFor="appointment-date" className="mb-2 block text-sm font-medium">
                  Appointment date
                </label>
                <Input id="appointment-date" type="date" className="h-11" />
              </div>
              <fieldset>
                <legend className="mb-2 text-sm font-medium">Available times</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {timeSlots.map((time, index) => (
                    <div key={time}>
                      <input
                        className="peer sr-only"
                        type="radio"
                        name="time"
                        id={`time-${index}`}
                        defaultChecked={index === 1}
                      />
                      <label
                        htmlFor={`time-${index}`}
                        className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg border bg-background px-3 text-sm font-medium transition-colors hover:bg-muted peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground"
                      >
                        {time}
                      </label>
                    </div>
                  ))}
                </div>
              </fieldset>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">3. Your details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label htmlFor="patient-name" className="mb-2 block text-sm font-medium">
                  Full name
                </label>
                <Input id="patient-name" name="name" autoComplete="name" placeholder="Your name" className="h-11" />
              </div>
              <div>
                <label htmlFor="patient-email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <Input
                  id="patient-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-11"
                />
              </div>
              <p className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                Your name and email are used only to manage this booking and send its confirmation.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="lg:sticky lg:top-24">
          <CardHeader>
            <CardTitle className="text-xl">Booking summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <dl className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-muted-foreground">Service</dt>
                  <dd className="font-medium">{selectedService.name}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-muted-foreground">Duration</dt>
                  <dd className="font-medium">{selectedService.durationMinutes} minutes</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CreditCard className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-muted-foreground">Total</dt>
                  <dd className="font-medium">{formatCurrency(selectedService.priceCents)}</dd>
                </div>
              </div>
            </dl>
            <Button type="button" disabled className="h-11 w-full rounded-full">
              Continue to payment
            </Button>
            <p className="flex items-start justify-center gap-1.5 text-center text-xs leading-5 text-muted-foreground">
              <LockKeyhole className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              Stripe Checkout will be connected in the next implementation phase.
            </p>
          </CardContent>
        </Card>
      </div>
    </Container>
  );
}
