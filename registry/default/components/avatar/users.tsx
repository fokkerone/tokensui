import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar/radix';

export default function AvatarDemo() {
  return (
    <div className="flex items-center rounded-full p-0.5 gap-1.5 border border-border shadow-sm shadow-black/5">
      <div className="flex -space-x-1">
        <Avatar size="xs" className="border border-background hover:z-10">
          <AvatarImage src="/media/avatars/2.png" alt="@maximus" className="" />
          <AvatarFallback>CH</AvatarFallback>
        </Avatar>
        <Avatar size="xs" className="border border-background hover:z-10">
          <AvatarImage src="/media/avatars/4.png" alt="@maximus" className="" />
          <AvatarFallback>CH</AvatarFallback>
        </Avatar>
        <Avatar size="xs" className=" border-background hover:z-10">
          <AvatarImage src="/media/avatars/6.png" alt="@maximus" className="" />
          <AvatarFallback>CH</AvatarFallback>
        </Avatar>
        <Avatar size="xs" className=" border-background hover:z-10">
          <AvatarImage src="/media/avatars/8.png" alt="@maximus" />
          <AvatarFallback>CH</AvatarFallback>
        </Avatar>
      </div>

      <p className="text-xs text-muted-foreground me-1.5">
        Trusted by <span className="font-semibold text-foreground">100K+</span> useers.
      </p>
    </div>
  );
}
