"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getAdminMembership } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const loginErrors = {
  invalid_credentials: "invalid_credentials",
  invalid_input: "invalid_input",
  not_authorized: "not_authorized",
} as const;

function redirectToLogin(error: keyof typeof loginErrors): never {
  redirect(`/admin?error=${loginErrors[error]}`);
}

export async function signIn(formData: FormData) {
  const emailValue = formData.get("email");
  const passwordValue = formData.get("password");

  if (typeof emailValue !== "string" || typeof passwordValue !== "string") {
    redirectToLogin("invalid_input");
  }

  const email = emailValue.trim().toLowerCase();
  const password = passwordValue;

  if (!email || email.length > 320 || !password || password.length > 1024) {
    redirectToLogin("invalid_input");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirectToLogin("invalid_credentials");
  }

  const membership = await getAdminMembership(supabase);

  if (!membership) {
    await supabase.auth.signOut();
    redirectToLogin("not_authorized");
  }

  revalidatePath("/admin", "layout");
  redirect("/admin/bookings");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/admin", "layout");
  redirect("/admin");
}

export async function updatePassword(formData: FormData) {
  const passwordValue = formData.get("password");
  const confirmPasswordValue = formData.get("confirmPassword");

  if (
    typeof passwordValue !== "string" ||
    typeof confirmPasswordValue !== "string"
  ) {
    redirect("/admin/update-password?error=weak_password");
  }

  if (passwordValue !== confirmPasswordValue) {
    redirect("/admin/update-password?error=mismatch");
  }

  const meetsPolicy =
    passwordValue.length >= 10 &&
    passwordValue.length <= 128 &&
    /[a-z]/.test(passwordValue) &&
    /[A-Z]/.test(passwordValue) &&
    /\d/.test(passwordValue);

  if (!meetsPolicy) {
    redirect("/admin/update-password?error=weak_password");
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims || !(await getAdminMembership(supabase))) {
    redirect("/admin?error=invalid_invite");
  }

  const { error } = await supabase.auth.updateUser({ password: passwordValue });

  if (error) {
    redirect("/admin/update-password?error=update_failed");
  }

  revalidatePath("/admin", "layout");
  redirect("/admin/bookings");
}
