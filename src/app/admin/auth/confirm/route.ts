import type { EmailOtpType } from "@supabase/supabase-js";
import { type NextRequest, NextResponse } from "next/server";

import { getAdminMembership } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type");
  const redirectTo = request.nextUrl.clone();

  redirectTo.search = "";

  if (tokenHash && type === "invite") {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: type as EmailOtpType,
    });

    if (!error && (await getAdminMembership(supabase))) {
      redirectTo.pathname = "/admin/update-password";
      return NextResponse.redirect(redirectTo);
    }
  }

  redirectTo.pathname = "/admin";
  redirectTo.searchParams.set("error", "invalid_invite");
  return NextResponse.redirect(redirectTo);
}
