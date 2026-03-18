import type { ComponentType } from "react";

import Footer from "@/registry/default/blocks/marketing/footer/footer02";
import {
  ActivityIcon,
  AwardIcon,
  BellIcon,
  ChartColumnStackedIcon,
  ChevronRightIcon,
  CircleQuestionMarkIcon,
  ClipboardListIcon,
  Clock8Icon,
  FolderIcon,
  LanguagesIcon,
  PencilIcon,
  SearchIcon,
  SettingsIcon,
  Share2Icon,
  StarIcon,
  TrendingUpIcon,
  UserIcon,
} from "lucide-react";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/default/ui/resizeable/base";

import { Button } from "@/registry/default/ui/button/base";
import { Separator } from "@/registry/default/ui/separator/base";
import { Card, CardContent } from "@/registry/default/ui/card/base";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar/base";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible/radix";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/registry/default/ui/sidebar/radix";

import LogoSvg from "@/assets/svg/logo";
// import SearchDialog from "@/components/shadcn-studio/blocks/dialog-search";
// import ShareDropdown from "@/components/shadcn-studio/blocks/dropdown-share";
// import LanguageDropdown from "@/components/shadcn-studio/blocks/dropdown-language";
// import ActivityDialog from "@/components/shadcn-studio/blocks/dialog-activity";
// import NotificationDropdown from "@/components/shadcn-studio/blocks/dropdown-notification";
// import ProfileDropdown from "@/components/shadcn-studio/blocks/dropdown-profile";

type MenuSubItem = {
  label: string;
  href: string;
  badge?: string;
};

type MenuItem = {
  icon: ComponentType;
  label: string;
} & (
  | {
      href: string;
      badge?: string;
      items?: never;
    }
  | { href?: never; badge?: never; items: MenuSubItem[] }
);

const menuItems: MenuItem[] = [
  {
    icon: ChartColumnStackedIcon,
    label: "Dashboard",
    href: "#",
    badge: "3",
  },
];

const pagesItems: MenuItem[] = [
  {
    icon: UserIcon,
    label: "Student Profile",
    href: "#",
  },
  {
    icon: TrendingUpIcon,
    label: "Progress",
    href: "#",
  },
  {
    icon: PencilIcon,
    label: "Assignments",
    href: "#",
    badge: "2",
  },
  {
    icon: Clock8Icon,
    label: "Schedule",
    href: "#",
  },
  {
    icon: FolderIcon,
    label: "Resources",
    items: [
      { label: "Course Materials", href: "#" },
      { label: "Lecture Notes", href: "#" },
      { label: "Additional Readings", href: "#", badge: "5" },
    ],
  },
  {
    icon: ClipboardListIcon,
    label: "Reports",
    href: "#",
  },
  {
    icon: AwardIcon,
    label: "Certificates",
    href: "#",
  },
];

const miscItems: MenuItem[] = [
  {
    icon: StarIcon,
    label: "Reviews",
    href: "#",
  },
  {
    icon: CircleQuestionMarkIcon,
    label: "FAQ",
    href: "#",
  },
  {
    icon: SettingsIcon,
    label: "Settings",
    items: [
      { label: "Profile Settings", href: "#" },
      { label: "General Preferences", href: "#" },
    ],
  },
];

const shareData = [
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png",
    name: "John Garrett",
    email: "john@example.com",
    role: "admin",
  },
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png",
    name: "Laura Perez",
    email: "laura@example.com",
    role: "can-view",
  },
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
    name: "Shane Adkins",
    email: "shane@example.com",
    role: "admin",
  },
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png",
    name: "Clara Brady",
    email: "clara@example.com",
    role: "can-edit",
  },
];

const morePeople = [
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-8.png",
    name: "Daisy Mitchell",
  },
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-9.png",
    name: "Stephen Adams",
  },
];

const SidebarGroupedMenuItems = ({
  data,
  groupLabel,
}: {
  data: MenuItem[];
  groupLabel?: string;
}) => {
  return (
    <SidebarGroup>
      {groupLabel && <SidebarGroupLabel>{groupLabel}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {data.map((item) =>
            item.items ? (
              <Collapsible className="group/collapsible" key={item.label}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={item.label}>
                      <item.icon />
                      <span>{item.label}</span>
                      <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.label}>
                          <SidebarMenuSubButton
                            className="justify-between"
                            asChild
                          >
                            <a href={subItem.href}>
                              {subItem.label}
                              {subItem.badge && (
                                <span className="bg-primary/10 flex h-5 min-w-5 items-center justify-center rounded-full text-xs">
                                  {subItem.badge}
                                </span>
                              )}
                            </a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            ) : (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton tooltip={item.label} asChild>
                  <a href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
                {item.badge && (
                  <SidebarMenuBadge className="bg-primary/10 rounded-full">
                    {item.badge}
                  </SidebarMenuBadge>
                )}
              </SidebarMenuItem>
            ),
          )}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

const ApplicationShellInner = () => {
  const { open } = useSidebar();
  return (
    <>
      <Sidebar
        collapsible="icon"
        className="[&_[data-slot=sidebar-inner]]:bg-muted !border-r-0"
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                className="gap-2.5 bg-transparent! [&>svg]:size-8"
                asChild
              >
                <a href="#">
                  <LogoSvg className="[&_rect]:fill-muted [&_rect:first-child]:fill-primary" />
                  <span className="text-xl font-semibold">Tokens</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent className="mt-12">
          {!open && <SidebarTrigger className="[&_svg]:!size-5" />}
          <SidebarGroupedMenuItems data={menuItems} />
          <SidebarGroupedMenuItems data={pagesItems} groupLabel="Pages" />
          <SidebarGroupedMenuItems data={miscItems} groupLabel="Misc" />
        </SidebarContent>
        <SidebarFooter className="p-3 in-data-[state=collapsed]:hidden">
          Footer
        </SidebarFooter>
      </Sidebar>
      <div className="flex flex-1 flex-col">
        <header className="bg-muted sticky top-0 z-50 flex items-center justify-between gap-6 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-4">
            {open && <SidebarTrigger className="[&_svg]:!size-5" />}
            <Separator orientation="vertical" className="hidden h-6 sm:block" />
            {/* <SearchDialog
              trigger={
                <>
                  <Button
                    variant="ghost"
                    className="hidden !bg-transparent px-1 py-0 font-normal sm:block"
                  >
                    <div className="text-muted-foreground hidden items-center gap-1.5 text-sm sm:flex">
                      <SearchIcon />
                      <span>Type to search...</span>
                    </div>
                  </Button>
                  <Button variant="ghost" size="icon" className="sm:hidden">
                    <SearchIcon />
                    <span className="sr-only">Search</span>
                  </Button>
                </>
              }
            /> */}
          </div>
          <div className="flex items-center gap-1.5">
            Aa aAa
            {/* <ShareDropdown
              data={shareData}
              morePeople={morePeople}
              trigger={
                <Button variant="ghost" size="icon">
                  <Share2Icon />
                </Button>
              }
            />
            <LanguageDropdown
              trigger={
                <Button variant="ghost" size="icon">
                  <LanguagesIcon />
                </Button>
              }
            />
            <ActivityDialog
              trigger={
                <Button variant="ghost" size="icon">
                  <ActivityIcon />
                </Button>
              }
            />
            <NotificationDropdown
              trigger={
                <Button variant="ghost" size="icon" className="relative">
                  <BellIcon />
                  <span className="bg-destructive absolute top-2 right-2.5 size-2 rounded-full" />
                </Button>
              }
            />
            <ProfileDropdown
              trigger={
                <Button variant="ghost" size="icon" className="size-9.5">
                  <Avatar className="size-9.5 rounded-md">
                    <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                </Button>
              }
            /> */}
          </div>
        </header>
        <main className="size bg-muted flex-1">
          <div className="min-h-dvh dark:bg-neutral-400 ">
            <ResizablePanelGroup
              orientation="horizontal"
              className="min-h-dvh border"
            >
              <ResizablePanel defaultSize={25}>
                <div className="h-full">asdas</div>
              </ResizablePanel>
              <ResizableHandle aria-orientation="vertical" withHandle />
              <ResizablePanel defaultSize={75}>
                <div className="h-full bg-neutral-200">Mopwws</div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
          <Footer />
        </main>
      </div>
    </>
  );
};

const ApplicationShell = () => {
  return (
    <div className="bg-pink flex min-h-dvh w-full">
      <SidebarProvider>
        <ApplicationShellInner />
      </SidebarProvider>
    </div>
  );
};

export default ApplicationShell;
