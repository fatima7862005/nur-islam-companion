import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AdminSidebar, AdminMobileNav } from "@/components/admin/AdminShell";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin — Nūr" }] }),
  component: AdminLayout,
});

function AdminLayout() {
  const { hasRole, loading } = useAuth();
  if (loading) return null;
  if (!hasRole("admin")) throw redirect({ to: "/dashboard" });

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 min-w-0">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <AdminMobileNav />
          <Outlet />
        </div>
      </main>
    </div>
  );
}
