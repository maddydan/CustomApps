import { redirect } from "next/navigation";

import { signOut } from "@/app/admin/actions";
import { AdminNavigation, AdminTopBar } from "@/components/admin/admin-navigation";
import { getAdminMembership } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/admin?error=session_required");
  }

  const membership = await getAdminMembership(supabase);

  if (!membership) {
    redirect("/admin?error=not_authorized");
  }

  return (
    <div className="min-h-svh pb-24 md:pb-0">
      <AdminTopBar signOutAction={signOut} />
      <AdminNavigation />
      {children}
    </div>
  );
}
