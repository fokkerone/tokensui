import {
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/registry/default/ui/sidebar/radix";

import SideBarPattern02 from "@/registry/default/components/sidebar-radix/sidebar-pattern02";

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
      <SideBarPattern02 />
      <div className="flex flex-1 flex-col h-full bg-white m-3 min-h-[calc(100dvh-2rem)] rounded-xl border border-stone-400/40 shadow-xl p-4">
        <main className="flex-1">Content</main>
      </div>
    </>
  );
};

const AppShell = () => {
  return (
    <>
      <div className="min-h-screen flex flex-col bg-stone-200">
        <SidebarProvider>
          <ApplicationShellInner />
        </SidebarProvider>
      </div>
    </>
  );
};

export default AppShell;
