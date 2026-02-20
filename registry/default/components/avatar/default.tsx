import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar/base";

export default function Component() {
  return (
    <Avatar>
      <AvatarImage src="/media/avatars/9.jpg" alt="@" />
      <AvatarFallback>CH</AvatarFallback>
    </Avatar>
  );
}
