import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/feature/dashboard/components/app-sidebar";
import { SideBarNavbar } from "@/feature/dashboard/components/sidebar-navbar";
import React from "react";

function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-screen overflow-hidden">
        {/* Sidebar stays fixed */}
        <AppSidebar />

        {/* Right panel with navbar + scrollable content */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Fixed navbar */}
          <SideBarNavbar />

          {/* Only this scrolls vertically */}
          <main className="flex-1 overflow-auto p-4">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default DashboardLayout;
