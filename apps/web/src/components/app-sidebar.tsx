"use client";

import * as React from "react";
import {
    AudioWaveform,
    Bot,
    Command,
    GalleryVerticalEnd,
    Home,
    LayoutDashboard,
    MessageSquare,
    Settings2,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarRail,
} from "@/components/ui/sidebar";

// This is sample data.
const data = {
    user: {
        name: "User",
        email: "user@example.com",
        avatar: "/avatars/user.jpg",
    },
    teams: [
        {
            name: "AI Web App",
            logo: GalleryVerticalEnd,
            plan: "Pro",
            url: "/",
        },
    ],
    navMain: [
        {
            title: "Home",
            url: "/",
            icon: Home,
            isActive: true,
            items: [
                {
                    title: "Dashboard",
                    url: "/dashboard",
                },
            ],
        },
        // {
        //     title: "Dashboard",
        //     url: "/dashboard",
        //     icon: LayoutDashboard,
        // },
        {
            title: "AI Chat",
            url: "/ai",
            icon: Bot,
            items: [
                {
                    title: "New Chat",
                    url: "/ai",
                },
                {
                    title: "Chat History",
                    url: "/ai/history",
                },
            ],
        },
        {
            title: "Settings",
            url: "/settings",
            icon: Settings2,
            items: [
                {
                    title: "Profile",
                    url: "/settings/profile",
                },
                {
                    title: "Preferences",
                    url: "/settings/preferences",
                },
                {
                    title: "API Keys",
                    url: "/settings/api",
                },
            ],
        },
    ],
    projects: [
        {
            name: "AI Assistant",
            url: "/ai",
            icon: MessageSquare,
        },
    ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <TeamSwitcher teams={data.teams} />
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={data.navMain} />
                <NavProjects projects={data.projects} />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={data.user} />
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
