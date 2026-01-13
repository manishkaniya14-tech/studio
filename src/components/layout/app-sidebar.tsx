
"use client"

import {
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
import { Handshake, LogOut } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"
import { useLanguage } from "@/context/language-context"
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { translations } = useLanguage();
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("Citizen");
  const [avatar, setAvatar] = useState("https://picsum.photos/seed/avatar/40/40");

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    const storedAvatar = localStorage.getItem('userAvatar');
    if (storedEmail) {
      setUserEmail(storedEmail);
      setUserName(storedEmail.split('@')[0] || "Citizen");
    }
    if (storedAvatar) {
      setAvatar(storedAvatar);
    }
  }, [pathname]); // Rerun on navigation to update avatar if changed

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userAvatar'); // Also clear avatar on logout
    router.push('/');
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
           <Handshake className="w-8 h-8 text-primary" />
          <span className="text-lg font-semibold font-headline">Namma Seva</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navLinks.map((link) => (
            <SidebarMenuItem key={link.href}>
              <SidebarMenuButton
                onClick={() => router.push(link.href)}
                isActive={pathname === link.href || (link.href !== '/home' && link.href !== '/' && pathname.startsWith(link.href))}
                tooltip={{ children: translations[link.labelKey] }}
              >
                <link.icon />
                <span>{translations[link.labelKey]}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border pt-2 mt-auto">
          <Link href="/home/profile" passHref>
            <div className={cn(
                "flex items-center gap-2 p-2 rounded-md hover:bg-sidebar-accent cursor-pointer",
                pathname.includes("/home/profile") && "bg-sidebar-accent"
                )}>
                <Avatar className="h-9 w-9">
                    <AvatarImage src={avatar} alt="User Avatar" />
                    <AvatarFallback>{userName.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                    <span className="text-sm font-medium">{userName}</span>
                    <span className="text-xs text-sidebar-foreground/70">{userEmail}</span>
                </div>
            </div>
          </Link>
          <SidebarMenu>
              <SidebarMenuItem>
              <SidebarMenuButton onClick={handleLogout} tooltip={{ children: "Logout"}}>
                  <LogOut />
                  <span>{translations.logout}</span>
              </SidebarMenuButton>
              </SidebarMenuItem>
          </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
