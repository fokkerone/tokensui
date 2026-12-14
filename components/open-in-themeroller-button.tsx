import Link from "next/link";
import { PaletteIcon } from "lucide-react";
import { cn } from "@/registry/default/lib/utils";
import { Button } from "@/registry/default/ui/button/base";

export function OpenInThemerollerButton({
  name,
  className,
  ...props
}: { name?: string } & React.ComponentProps<typeof Button>) {
  const href = name ? `/themeroller?component=${encodeURIComponent(name)}` : "/themeroller";
  return (
    <Button
      aria-label="Open in Themeroller"
      title="Open in Themeroller"
      size="sm"
      className={cn(
        "flex shadow-none bg-black text-white hover:bg-black hover:text-white dark:bg-white dark:text-black",
        className,
      )}
      {...props}
    >
      <Link href={href}>
        <PaletteIcon className="size-4" />
      </Link>
    </Button>
  );
}
