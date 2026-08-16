import type { Metadata } from "next";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { signIn } from "@/app/admin/actions";
import { SignInButton } from "@/components/admin/sign-in-button";
import { Container } from "@/components/shared/container";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { siteConfig } from "@/config/site";
import { getAdminMembership } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Admin sign in",
  description: "Sign in to manage therapy bookings and availability.",
};

const errorMessages: Record<string, string> = {
  invalid_credentials: "The email or password is incorrect.",
  invalid_input: "Enter a valid email and password.",
  invalid_invite:
    "This invitation or password link is invalid or has expired. Request a new link.",
  not_authorized: "This account is not authorized to manage the practice.",
  session_required: "Sign in to continue to the admin area.",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (data?.claims && (await getAdminMembership(supabase))) {
    redirect("/admin/bookings");
  }

  const { error } = await searchParams;
  const errorMessage = error ? errorMessages[error] : undefined;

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
          <CardContent>
            <form action={signIn} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="mb-2 block text-sm font-medium">Email</label>
              <Input id="admin-email" name="email" type="email" autoComplete="username" placeholder="therapist@example.com" required maxLength={320} className="h-11" />
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-sm font-medium">Password</label>
              <Input id="admin-password" name="password" type="password" autoComplete="current-password" required maxLength={1024} className="h-11" />
            </div>
            {errorMessage ? (
              <p role="alert" className="rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {errorMessage}
              </p>
            ) : null}
            <SignInButton />
            <p className="flex items-start justify-center gap-1.5 text-center text-xs leading-5 text-muted-foreground">
              <LockKeyhole className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              Access is limited to approved practice administrators.
            </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </Container>
  );
}
