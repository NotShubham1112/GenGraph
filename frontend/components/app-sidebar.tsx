"use client";

import {
  Search,
  MessageSquare,
  Globe,
  CheckCircle2,
  Settings2,
  LifeBuoy,
  Send,
  Zap,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useDashboard } from "@/components/dashboard/dashboard-context"

const data = {
  user: {
    name: "Alex Miller",
    email: "alex@gengraph.ai",
    avatar: "/avatars/user.jpg",
  },
  navMain: [
    {
      title: "Discover",
      id: "discovery",
      url: "#",
      icon: Search,
      isActive: true,
    },
    {
      title: "AI Chat",
      id: "chat",
      url: "#",
      icon: MessageSquare,
    },
    {
      title: "Marketplace",
      id: "marketplace",
      url: "#",
      icon: Globe,
    },
    {
      title: "Evaluate",
      id: "evaluate",
      url: "#",
      icon: CheckCircle2,
    },
  ],
}

import { SidebarSeparator } from "@/components/ui/sidebar"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { setActiveTab } = useDashboard();

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">
                <div className="bg-primary text-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Zap className="size-4 fill-current" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-bold tracking-tight">GenGraph</span>
                  <span className="truncate text-xs text-muted-foreground">AI Dataset Platform</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} onTabChange={(id: any) => setActiveTab(id)} />
      </SidebarContent>
      <SidebarFooter>
        <SidebarSeparator />
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}

