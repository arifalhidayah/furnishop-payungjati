import AdminSidebar from "@/components/admin/AdminSidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin | PayungJati Jepara", template: "%s | Admin PayungJati" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F7F4EE]">
      <AdminSidebar />
      <div className="admin-content min-h-screen bg-[#F7F4EE]">{children}</div>
    </div>
  );
}
