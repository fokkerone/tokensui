import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar/radix";
import { Badge } from "@/registry/default/ui/badge/radix";

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap gap-6">
      <Avatar>
        <AvatarImage
          className="rounded-lg"
          src="/media/avatars/14.png"
          alt="Toui.dv Token UI. Shadcn on Tokens"
        />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge>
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
          alt="Toui.dv Token UI. Design Tokens with Base-UI and Radix-UI"
        />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge>
          <Badge
            variant="info"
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
