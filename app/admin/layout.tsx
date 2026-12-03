import AdminSidebar from "@/components/admin/AdminSidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin | PayungJati Jepara", template: "%s | Admin PayungJati" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F5F5F3]">
      <AdminSidebar />
      <div className="admin-content">{children}</div>
    </div>
  );
}
