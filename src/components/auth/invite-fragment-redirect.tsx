"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { createClient } from "@/lib/supabase/client";

export function AuthFragmentRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (window.location.pathname === "/admin/update-password") {
      return;
    }

    const fragment = new URLSearchParams(window.location.hash.slice(1));
    const type = fragment.get("type");

    if (type !== "invite" && type !== "recovery") {
      return;
    }

    const supabase = createClient();

    async function continuePasswordSetup() {
      const accessToken = fragment.get("access_token");
      const refreshToken = fragment.get("refresh_token");
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );

      if (!accessToken || !refreshToken) {
        router.replace("/admin?error=invalid_invite");
        return;
      }

      const { error } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });

      if (error) {
        router.replace("/admin?error=invalid_invite");
        return;
      }

      router.replace("/admin/update-password");
    }

    void continuePasswordSetup();
  }, [router]);

  return null;
}
