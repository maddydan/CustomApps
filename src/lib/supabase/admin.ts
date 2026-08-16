import type { SupabaseClient } from "@supabase/supabase-js";

export type AdminMembership = {
  business_id: string;
  role: "admin";
};

export async function getAdminMembership(supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from("business_members")
    .select("business_id, role")
    .limit(1)
    .maybeSingle<AdminMembership>();

  if (error) {
    return null;
  }

  return data;
}
