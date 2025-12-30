"use client"

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { navLinks } from "@/lib/data"
import { LogOut, ChevronsLeft, ChevronsRight } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "../ui/button"

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-primary rounded-full" />
            <span className="text-lg font-semibold font-headline">AI Seva</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navLinks.map((link) => (
              <SidebarMenuItem key={link.href}>
                <SidebarMenuButton
                  onClick={() => router.push(link.href)}
                  isActive={pathname === link.href || (link.href !== '/dashboard' && pathname.startsWith(link.href))}
                  tooltip={{ children: link.label }}
                >
                  <link.icon />
                  <span>{link.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="border-t border-sidebar-border pt-2">
            <div className="flex items-center gap-2 p-2">
                <Avatar className="h-9 w-9">
                    <AvatarImage src="https://picsum.photos/seed/avatar/40/40" alt="User Avatar" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                    <span className="text-sm font-medium">Citizen</span>
                    <span className="text-xs text-sidebar-foreground/70">citizen@seva.gov</span>
                </div>
            </div>
            <SidebarMenu>
                <SidebarMenuItem>
                <SidebarMenuButton onClick={() => router.push('/')} tooltip={{ children: "Logout"}}>
                    <LogOut />
                    <span>Logout</span>
                </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}
