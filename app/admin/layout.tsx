import AdminSidebar from "@/components/admin/AdminSidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin | LuxiWood", template: "%s | Admin LuxiWood" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f7" }}>
      <AdminSidebar />
      <div className="admin-content">
        {children}
      </div>
    </div>
  );
}