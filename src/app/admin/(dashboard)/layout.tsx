import { AdminNavigation, AdminTopBar } from "@/components/admin/admin-navigation";

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh pb-24 md:pb-0">
      <AdminTopBar />
      <AdminNavigation />
      {children}
    </div>
  );
}
