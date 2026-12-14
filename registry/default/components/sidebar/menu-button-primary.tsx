import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/registry/default/ui/sidebar/base";
import {
  FolderIcon,
  HouseIcon,
  InboxIcon,
  PlusIcon,
  SettingsIcon,
} from "lucide-react";

const items = [
  { icon: HouseIcon, label: "Home", active: true },
  { icon: InboxIcon, label: "Inbox", badge: "4" },
  { icon: FolderIcon, label: "Projects" },
  { icon: SettingsIcon, label: "Settings" },
];

export default function Component() {
  return (
    <SidebarProvider className="min-h-0">
      <Sidebar collapsible="none" className="h-auto rounded-lg border">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton variant="primary">
                <PlusIcon />
                <span>New project</span>
              </SidebarMenuButton>
              <SidebarMenuBadge>⌘N</SidebarMenuBadge>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton isActive={item.active}>
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                    {item.badge && (
                      <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
