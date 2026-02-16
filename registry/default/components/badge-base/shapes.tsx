import { Badge } from "@/registry/default/ui/badge/base";

export default function Component() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Badge variant="primary" shape="circle">
        BaseUI
      </Badge>
    </div>
  );
}
