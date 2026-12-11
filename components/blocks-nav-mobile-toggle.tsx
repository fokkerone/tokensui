"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/registry/default/ui/button/base";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/default/ui/sheet/base";
import { Menu } from "lucide-react";
import { BlocksNav } from "./blocks-nav";

export function BlocksNavMobileToggle() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const pathname = usePathname();

  // Close sheet when route changes
  useEffect(() => {
    setIsSheetOpen(false);
  }, [pathname]);

  return (
    <div className="lg:hidden -ms-2.5">
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent className="p-0 gap-0 w-[225px]" side="left" showCloseButton={false}>
          <SheetHeader className="p-0 space-y-0">
            <SheetTitle className="sr-only">Blocks navigation</SheetTitle>
          </SheetHeader>
          <SheetBody className="p-0 overflow-y-auto">
            <BlocksNav />
          </SheetBody>
        </SheetContent>
      </Sheet>
    </div>
  );
}
