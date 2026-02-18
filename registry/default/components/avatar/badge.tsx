import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar/base";
import { Badge } from "@/registry/default/ui/badge/radix";

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap gap-6">
      <Avatar>
        <AvatarImage
          className="rounded-lg"
          src="/media/avatars/maxim.jpeg"
          alt="@maxim.chartier"
        />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge className="-end-2 -top-2">
          <Badge
            variant="primary"
            size="sm"
            shape="circle"
            className="border border-background"
          >
            6
          </Badge>
        </AvatarBadge>
      </Avatar>

      <Avatar>
        <AvatarImage
          className="rounded-lg"
          src="/media/avatars/14.png"
          alt="@reui"
        />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge className="-end-2 -bottom-2">
          <Badge
            variant="destructive"
            size="sm"
            shape="circle"
            className="border border-background"
          >
            3
          </Badge>
        </AvatarBadge>
      </Avatar>
    </div>
  );
}
