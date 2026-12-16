import {
  Navbar,
  NavbarItem,
  NavbarMainItems,
  BottomNavItems,
  AppLogo,
  NavbarContent,
} from "@/registry/default/ui/navbar/base";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar/base";

import { Home, Lock, FileText, Settings2, BarChart3 } from "lucide-react";

export default function DefaultDemo() {
  return (
    // The Navbar is fixed to the viewport by default; here it sits in a mock app frame.
    <div className="flex h-[480px] w-full overflow-hidden rounded-lg border border-border bg-background">
      <Navbar className="relative h-full">
        <AppLogo href="/">
          <svg
            viewBox="0 0 345 377"
            xmlns="http://www.w3.org/2000/svg"
            className="size-7 shrink-0 fill-current"
            aria-label="Token UI"
          >
            <g transform="matrix(1,0,0,1,-1730.332246,-2131)">
              <g transform="matrix(0.5,0.866025,-0.866025,0.5,1880.036601,880.727271)">
                <path d="M1092.372,748.267L1092.75,607.848L1218.45,535.262L1384.966,631.4L1385.048,731.573L1346.127,754.135L1346.301,653.723L1218.45,579.908L1131.721,630.348L1131.343,770.767L1092.372,748.267Z" />
              </g>
              <g transform="matrix(-0.5,0.866025,-0.866025,-0.5,3143.888497,1641.43258)">
                <path d="M1350.594,612.224L1350.594,793.962L1266.962,842.247L1229.951,820.533L1311.93,773.202L1311.737,634.19L1212.873,576.953L1094.799,645.112L1094.799,602.034L1213.852,533.298L1350.594,612.224Z" />
              </g>
              <g transform="matrix(0.5,0.866025,0.866025,-0.5,658.014666,1650.116334)">
                <path d="M1334.369,596.748L1224.287,532.633L1087.196,610.513L1087.346,805.571L1163.013,849.258L1201.678,826.935L1125.861,783.161L1125.861,633.365L1223.646,576.908L1334.369,641.562L1334.369,596.748Z" />
              </g>
            </g>
          </svg>
        </AppLogo>
        {/* Navigation Sections */}
        <NavbarContent>
          {/* Section 1: Main Navigation */}
          <NavbarMainItems>
            <NavbarItem label="Dashboard">
              <Home className="h-6 w-6" />
            </NavbarItem>
            <NavbarItem label="Permissons">
              <Lock className="h-6 w-6" />
            </NavbarItem>

            <NavbarItem label="Active Item" active>
              <FileText className="h-6 w-6" />
            </NavbarItem>

            <NavbarItem label="Admin Settinds">
              <Settings2 className="h-6 w-6" />
            </NavbarItem>

            <NavbarItem label="Permissons">
              <BarChart3 className="size-4" />
            </NavbarItem>
          </NavbarMainItems>
          {/* Bottom Section: User & Logout */}
          <BottomNavItems className="items-center">
            <Avatar>
              <AvatarImage src="/media/avatars/9.jpg" alt="@" />
              <AvatarFallback>CH</AvatarFallback>
            </Avatar>
          </BottomNavItems>
        </NavbarContent>
      </Navbar>
      <main className="flex flex-1 flex-col gap-3 p-6">
        <div className="h-6 w-40 rounded-md bg-muted" />
        <div className="h-4 w-72 max-w-full rounded-md bg-muted/60" />
        <div className="mt-2 flex-1 rounded-lg border border-dashed border-border" />
      </main>
    </div>
  );
}
