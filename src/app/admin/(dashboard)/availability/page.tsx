import type { Metadata } from "next";
import { CalendarClock, Info } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { generalAvailability, timeOptions } from "@/features/availability/data";

export const metadata: Metadata = {
  title: "General availability",
};

export default function AdminAvailabilityPage() {
  return (
    <Container className="max-w-4xl py-8 sm:py-12">
      <div>
        <p className="text-sm font-semibold tracking-[0.14em] text-primary uppercase">Schedule settings</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold">General availability</h1>
        <p className="mt-2 max-w-2xl leading-7 text-muted-foreground">
          Set the weekly windows patients can choose from. Appointment duration and existing bookings will be applied later.
        </p>
      </div>

      <Card className="mt-8 shadow-none">
        <CardHeader className="border-b">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-primary">
              <CalendarClock className="size-5" aria-hidden="true" />
            </span>
            <div>
              <CardTitle className="text-xl">Weekly hours</CardTitle>
              <CardDescription className="mt-1">Pacific time (America/Los_Angeles)</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="divide-y px-0">
          {generalAvailability.map((availability) => (
            <div
              key={availability.day}
              className="grid gap-3 px-4 py-5 sm:grid-cols-[8rem_1fr] sm:items-center sm:px-6"
            >
              <label className="flex items-center gap-3 font-medium">
                <input
                  type="checkbox"
                  defaultChecked={availability.enabled}
                  className="size-5 rounded border-input accent-primary"
                />
                {availability.day}
              </label>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                <label className="sr-only" htmlFor={`${availability.day}-start`}>
                  {availability.day} start time
                </label>
                <select
                  id={`${availability.day}-start`}
                  defaultValue={availability.startTime}
                  disabled={!availability.enabled}
                  className="h-10 min-w-0 rounded-lg border bg-background px-3 text-sm disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
                >
                  {timeOptions.map((time) => <option key={time}>{time}</option>)}
                </select>
                <span className="text-sm text-muted-foreground">to</span>
                <label className="sr-only" htmlFor={`${availability.day}-end`}>
                  {availability.day} end time
                </label>
                <select
                  id={`${availability.day}-end`}
                  defaultValue={availability.endTime}
                  disabled={!availability.enabled}
                  className="h-10 min-w-0 rounded-lg border bg-background px-3 text-sm disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
                >
                  {timeOptions.map((time) => <option key={time}>{time}</option>)}
                </select>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex max-w-xl items-start gap-2 text-xs leading-5 text-muted-foreground">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          Availability changes are not saved in this scaffold. Database persistence and scheduling rules come next.
        </p>
        <Button type="button" disabled className="h-11 rounded-full px-6">Save availability</Button>
      </div>
    </Container>
  );
}
