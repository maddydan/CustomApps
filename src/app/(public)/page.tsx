import {
  ArrowRight,
  Check,
  Clock3,
  HeartHandshake,
  MapPin,
  MessageCircleHeart,
  ShieldCheck,
  Video,
} from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/shared/container";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { services } from "@/features/services/data";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Choose your support",
    description: "Select the session that best fits what you need right now.",
  },
  {
    number: "02",
    title: "Find a time",
    description: "Pick from available online and in-person appointment times.",
  },
  {
    number: "03",
    title: "Reserve your session",
    description: "Add your contact details and complete secure payment.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden border-b">
        <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
          <div>
            <div className="mb-5 flex flex-wrap gap-2 text-xs font-medium text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5">
                <MapPin className="size-3.5 text-primary" aria-hidden="true" />
                Pasadena, CA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5">
                <Video className="size-3.5 text-primary" aria-hidden="true" />
                Online across California
              </span>
            </div>
            <h1 className="max-w-3xl text-balance font-heading text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Therapy that makes room for who you are becoming.
            </h1>
            <p className="mt-6 max-w-xl text-balance text-lg leading-8 text-muted-foreground sm:text-xl">
              Warm, practical support for adults and couples navigating anxiety, relationships, and meaningful change.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book"
                className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base")}
              >
                Book a consultation
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link
                href="#approach"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-full px-6 text-base",
                )}
              >
                Learn about the approach
              </Link>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
              No patient account required to book.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -inset-12 -z-10 rounded-full bg-secondary/70 blur-3xl" />
            <div className="rounded-[2rem] border bg-card p-5 shadow-[0_24px_80px_-40px_rgba(38,70,54,0.45)] sm:p-7">
              <div className="rounded-[1.4rem] bg-primary p-7 text-primary-foreground sm:p-9">
                <MessageCircleHeart className="size-9 opacity-80" aria-hidden="true" />
                <blockquote className="mt-12 text-balance font-heading text-3xl leading-tight sm:text-4xl">
                  “You don’t have to have it all figured out before you begin.”
                </blockquote>
              </div>
              <div className="grid grid-cols-3 divide-x pt-5 text-center">
                <div className="px-2">
                  <p className="font-heading text-xl font-semibold">LMFT</p>
                  <p className="mt-1 text-xs text-muted-foreground">Licensed care</p>
                </div>
                <div className="px-2">
                  <p className="font-heading text-xl font-semibold">50 min</p>
                  <p className="mt-1 text-xs text-muted-foreground">Standard session</p>
                </div>
                <div className="px-2">
                  <p className="font-heading text-xl font-semibold">2 formats</p>
                  <p className="mt-1 text-xs text-muted-foreground">Online or office</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="approach" className="scroll-mt-24 py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">A grounded approach</p>
            <h2 className="mt-3 text-balance font-heading text-4xl leading-tight font-semibold sm:text-5xl">
              Thoughtful care, without the clinical distance.
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Card className="border-0 bg-secondary/65 shadow-none ring-0">
              <CardHeader>
                <HeartHandshake className="mb-5 size-8 text-primary" aria-hidden="true" />
                <CardTitle className="text-xl">Collaborative</CardTitle>
                <CardDescription className="text-base leading-7">
                  We will shape therapy around your goals, pace, and lived experience.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-0 bg-accent/55 shadow-none ring-0">
              <CardHeader>
                <Check className="mb-5 size-8 text-primary" aria-hidden="true" />
                <CardTitle className="text-xl">Practical</CardTitle>
                <CardDescription className="text-base leading-7">
                  Leave with language, tools, and small next steps you can use between sessions.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </Container>
      </section>

      <section id="services" className="scroll-mt-24 border-y bg-card/60 py-16 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Services</p>
            <h2 className="mt-3 text-balance font-heading text-4xl font-semibold sm:text-5xl">
              Start with the kind of support you need.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.id} className="justify-between shadow-none">
                <CardHeader>
                  <CardTitle className="text-xl">{service.name}</CardTitle>
                  <CardDescription className="mt-2 min-h-20 text-base leading-7">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end justify-between gap-4 border-t pt-5">
                    <div className="text-sm text-muted-foreground">
                      <p className="flex items-center gap-1.5">
                        <Clock3 className="size-4" aria-hidden="true" />
                        {service.durationMinutes} minutes
                      </p>
                      <p className="mt-1">{service.format}</p>
                    </div>
                    <p className="font-heading text-lg font-semibold">{formatCurrency(service.priceCents)}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section id="about" className="scroll-mt-24 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div className="aspect-[4/3] rounded-[2rem] bg-[linear-gradient(145deg,var(--secondary),var(--accent))] p-6 sm:p-8">
            <div className="flex h-full flex-col justify-between rounded-[1.4rem] border border-primary/10 bg-card/75 p-7 backdrop-blur">
              <span className="grid size-20 place-items-center rounded-full bg-primary font-heading text-3xl text-primary-foreground">
                MB
              </span>
              <div>
                <p className="font-heading text-3xl font-semibold">{siteConfig.therapist.name}</p>
                <p className="mt-1 text-muted-foreground">
                  {siteConfig.therapist.credentials} · {siteConfig.therapist.pronouns}
                </p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Meet Maya</p>
            <h2 className="mt-3 text-balance font-heading text-4xl leading-tight font-semibold sm:text-5xl">
              A steady, curious partner in the work.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-8 text-muted-foreground sm:text-lg">
              <p>
                I help people understand the patterns beneath their stress and build more honest, sustainable ways of relating to themselves and others.
              </p>
              <p>
                My style is warm and direct. Sessions make room for reflection, but we will also stay connected to the changes you want in everyday life.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-primary py-16 text-primary-foreground sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-20">
            <div>
              <p className="text-sm font-semibold tracking-[0.16em] uppercase opacity-70">How booking works</p>
              <h2 className="mt-3 text-balance font-heading text-4xl font-semibold sm:text-5xl">A calm, simple start.</h2>
            </div>
            <ol className="grid gap-7 sm:grid-cols-3">
              {steps.map((step) => (
                <li key={step.number}>
                  <span className="text-sm font-semibold opacity-60">{step.number}</span>
                  <h3 className="mt-5 font-heading text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 opacity-75">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-12 border-t border-primary-foreground/20 pt-8 sm:flex sm:items-center sm:justify-between">
            <p className="max-w-xl text-balance font-heading text-2xl sm:text-3xl">Ready to see if this feels like a fit?</p>
            <Link
              href="/book"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "mt-5 h-12 rounded-full px-6 text-base sm:mt-0",
              )}
            >
              View available times <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
