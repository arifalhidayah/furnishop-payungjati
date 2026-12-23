"use client";
import { usePathname } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/admin/login") {
    return <div className="min-h-screen bg-[#F7F4EE]">{children}</div>;
  }
  return (
    <div className="min-h-screen bg-[#F7F4EE]">
      <AdminSidebar />
      <div className="admin-content min-h-screen bg-[#F7F4EE]">{children}</div>
    </div>
  );
}
