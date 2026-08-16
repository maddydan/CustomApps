"use client";

import { KeyRound } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

import { updatePassword } from "@/app/admin/actions";
import { SignInButton } from "@/components/admin/sign-in-button";
import { Container } from "@/components/shared/container";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

const errorMessages: Record<string, string> = {
  mismatch: "The passwords do not match.",
  update_failed: "The password could not be updated. Request a new password link.",
  weak_password:
    "Use at least 10 characters with uppercase, lowercase, and numeric characters.",
};

function UpdatePasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isReady, setIsReady] = useState(false);
  const error = searchParams.get("error");
  const errorMessage = error ? errorMessages[error] : undefined;

  useEffect(() => {
    let isActive = true;
    const supabase = createClient();

    async function verifyInvitationSession() {
      const fragment = new URLSearchParams(window.location.hash.slice(1));
      const type = fragment.get("type");
      const accessToken = fragment.get("access_token");
      const refreshToken = fragment.get("refresh_token");
      const hasAuthError = fragment.has("error") || fragment.has("error_code");

      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}`,
        );
      }

      if (hasAuthError) {
        router.replace("/admin?error=invalid_invite");
        return;
      }

      if (type === "invite" || type === "recovery") {
        if (!accessToken || !refreshToken) {
          router.replace("/admin?error=invalid_invite");
          return;
        }

        const { error: sessionError } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });

        if (sessionError) {
          router.replace("/admin?error=invalid_invite");
          return;
        }
      }

      const { data, error: claimsError } = await supabase.auth.getClaims();

      if (!isActive) {
        return;
      }

      if (claimsError || !data?.claims) {
        router.replace("/admin?error=invalid_invite");
        return;
      }

      setIsReady(true);
    }

    void verifyInvitationSession();

    return () => {
      isActive = false;
    };
  }, [router]);

  if (!isReady) {
    return (
      <Container className="grid min-h-svh max-w-lg place-items-center py-10">
        <p className="text-sm text-muted-foreground">Verifying your invitation…</p>
      </Container>
    );
  }

  return (
    <Container className="grid min-h-svh max-w-lg place-items-center py-10">
      <Card className="w-full">
        <CardHeader>
          <span className="mb-2 grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
            <KeyRound className="size-5" aria-hidden="true" />
          </span>
          <CardTitle className="text-2xl">Choose your password</CardTitle>
          <CardDescription>
            Finish setting up your therapist administrator account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={updatePassword} className="space-y-4">
            <div>
              <label htmlFor="new-password" className="mb-2 block text-sm font-medium">
                New password
              </label>
              <Input
                id="new-password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={10}
                maxLength={128}
                className="h-11"
              />
            </div>
            <div>
              <label htmlFor="confirm-password" className="mb-2 block text-sm font-medium">
                Confirm password
              </label>
              <Input
                id="confirm-password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                minLength={10}
                maxLength={128}
                className="h-11"
              />
            </div>
            {errorMessage ? (
              <p
                role="alert"
                className="rounded-lg border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              >
                {errorMessage}
              </p>
            ) : null}
            <SignInButton idleLabel="Save password" pendingLabel="Saving…" />
            <p className="text-xs leading-5 text-muted-foreground">
              Use at least 10 characters with uppercase, lowercase, and numeric characters.
            </p>
          </form>
        </CardContent>
      </Card>
    </Container>
  );
}

function VerificationFallback() {
  return (
    <Container className="grid min-h-svh max-w-lg place-items-center py-10">
      <p className="text-sm text-muted-foreground">Verifying your invitation…</p>
    </Container>
  );
}

export default function UpdatePasswordPage() {
  return (
    <Suspense fallback={<VerificationFallback />}>
      <UpdatePasswordForm />
    </Suspense>
  );
}
