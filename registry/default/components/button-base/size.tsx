import { Button } from '@/registry/default/ui/button/base';
import { UserPen } from 'lucide-react';

export default function Component() {
  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="xs">
          <UserPen />
          XSmall
        </Button>
        <Button variant="outline" size="sm">
          <UserPen />
          Small
        </Button>
        <Button variant="outline">
          <UserPen />
          Medium
        </Button>
        <Button variant="outline" size="lg">
          <UserPen />
          Large
        </Button>

        <Button variant="outline" size="xl">
          <UserPen />
          Extra Large
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon-xs">
          <UserPen />
        </Button>
        <Button variant="outline" size="icon-sm">
          <UserPen />
        </Button>
        <Button variant="outline">
          <UserPen />
        </Button>
        <Button variant="outline" size="icon-lg">
          <UserPen />
        </Button>

        <Button variant="outline" size="icon-xl">
          <UserPen />
        </Button>
      </div>
    </div>
  );
}
