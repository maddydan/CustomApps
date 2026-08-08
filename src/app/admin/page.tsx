import type { Metadata } from "next";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/shared/container";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin sign in",
  description: "Sign in to manage therapy bookings and availability.",
};

export default function AdminLoginPage() {
  return (
    <Container className="grid min-h-svh max-w-lg place-items-center py-10">
      <div className="w-full">
        <Link href="/" className="inline-flex items-center gap-2 rounded-md text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to public site
        </Link>
        <div className="mt-8 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-primary font-heading text-xl text-primary-foreground">W</span>
          <p className="mt-4 font-heading text-xl font-semibold">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">Therapist administration</p>
        </div>

        <Card className="mt-7">
          <CardHeader>
            <CardTitle className="text-2xl">Welcome back</CardTitle>
            <CardDescription>Sign in with your therapist administrator account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-sm font-medium">Email</label>
              <Input id="admin-email" type="email" autoComplete="username" placeholder="maya@example.com" className="h-11" />
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-sm font-medium">Password</label>
              <Input id="admin-password" type="password" autoComplete="current-password" className="h-11" />
            </div>
            <Button type="button" disabled className="h-11 w-full rounded-full">Sign in</Button>
            <p className="flex items-start justify-center gap-1.5 text-center text-xs leading-5 text-muted-foreground">
              <LockKeyhole className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              Supabase Auth will be connected in a later phase.
            </p>
          </CardContent>
        </Card>

        <div className="mt-5 text-center">
          <Link
            href="/admin/bookings"
            className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "h-10 rounded-full px-5")}
          >
            Preview the admin area
          </Link>
        </div>
      </div>
    </Container>
  );
}
