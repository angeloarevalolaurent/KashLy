"use client";

import { useState } from "react";
import AdminTopbar from "@/components/admin/AdminTopbar";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { User } from "@/src/schemas";

interface AdminShellProps {
  children: React.ReactNode;
  user: User;
}
export default function AdminShell({ children, user}: AdminShellProps) {

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#141B2D]">
      <AdminTopbar onOpenMobileMenu={() => setMobileMenuOpen(true)} 
          user={user}
        />

      <div className="flex min-h-[calc(100vh-4rem)]">
        <AdminSidebar
          mobileOpen={mobileMenuOpen}
          onCloseMobileMenu={() => setMobileMenuOpen(false)}
          user={user}
        />

        <main className="min-w-0 bg-white flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}