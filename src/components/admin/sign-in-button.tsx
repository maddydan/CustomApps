"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

export function SignInButton({
  idleLabel = "Sign in",
  pendingLabel = "Signing in…",
}: {
  idleLabel?: string;
  pendingLabel?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="h-11 w-full rounded-full"
    >
      {pending ? pendingLabel : idleLabel}
    </Button>
  );
}
