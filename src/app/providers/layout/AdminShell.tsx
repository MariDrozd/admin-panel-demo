import { AdminLayout } from "@/widgets/admin-layout";
import { AdminSidebar } from "@/widgets/admin-sidebar";
import { ThemeSwitcher } from "@/widgets/theme-switcher";
import { Outlet, ScrollRestoration } from "react-router";


export const AdminShell = () => {
  return (
    <>
      <ScrollRestoration />
      <AdminLayout
        header={<ThemeSwitcher />}
        sidebar={<AdminSidebar />}
      >
        <Outlet />
      </AdminLayout>
    </>
  );
};