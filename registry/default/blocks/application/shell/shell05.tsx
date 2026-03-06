import {
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/registry/default/ui/sidebar/radix";

import SideBarPattern01 from "@/registry/default/components/sidebar-radix/sidebar-pattern01";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/default/ui/resizeable/base";

import NavBar from "@/registry/default/blocks/application/navigation/navbar03";
import { Separator } from "@/registry/default/ui/separator/base";
import { Card, CardContent } from "@/registry/default/ui/card/base";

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

const ApplicationShellInner = () => {
  const { open } = useSidebar();
  return (
    <>
      <SideBarPattern01 />
      <div className="flex flex-1 flex-col ml-16 bg-neutral-800 h-full">
        <header className="bg-muted sticky top-0 z-50 flex items-center justify-between gap-6 px-4 py-1 sm:px-6 dark:border-neutral-900/70 border-b">
          <div className="flex items-center gap-4 h-12">
            {open && <SidebarTrigger className="[&_svg]:!size-5" />}

            <Card className="h-8 w-32 group-data-[size=sm]/card:px-1 px-0 py-1 rounded-sm bg-[repeating-linear-gradient(45deg,var(--muted),var(--muted)_1px,var(--card)_2px,var(--card)_15px)]"></Card>
          </div>
          <div className="flex items-center gap-1.5">
            <Card className="h-8 w-32 group-data-[size=sm]/card:px-1 px-0 py-1 rounded-sm bg-[repeating-linear-gradient(45deg,var(--muted),var(--muted)_1px,var(--card)_2px,var(--card)_15px)]"></Card>
          </div>
        </header>
        <main className="flex-1">
          <ResizablePanelGroup direction="horizontal" className="min-h-dvh">
            <ResizablePanel defaultSize={75}>
              <div className="p-4">
                <Card className="h-250">
                  <CardContent className="h-full">
                    <div className="h-full rounded-md border bg-[repeating-linear-gradient(45deg,var(--muted),var(--muted)_1px,var(--card)_2px,var(--card)_15px)]" />
                  </CardContent>
                </Card>
              </div>
            </ResizablePanel>
            <ResizableHandle aria-orientation="vertical" withHandle />
            <ResizablePanel defaultSize={75}>
              <div className="p-4">
                <Card className="h-250">
                  <CardContent className="h-full">
                    <div className="h-full rounded-md border bg-[repeating-linear-gradient(45deg,var(--muted),var(--muted)_1px,var(--card)_2px,var(--card)_15px)]" />
                  </CardContent>
                </Card>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </main>
      </div>
    </>
  );
};

const AppShell = () => {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <SidebarProvider>
          <NavBar />
          <ApplicationShellInner />
        </SidebarProvider>
      </div>
    </>
  );
};

export default AppShell;
