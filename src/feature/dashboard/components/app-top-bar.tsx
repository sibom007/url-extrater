"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppTopBar() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton asChild size="lg" className="gap-2">
          <Link href="/">
            {/* Logo (unchanged size) */}
            <div className="bg-sidebar-accent-foreground text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
              <Image src="/logo.svg" alt="logo" width={20} height={20} />
            </div>

            {/* App name */}
            <span className="truncate text-sm font-semibold">
              Url Extracter
            </span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
