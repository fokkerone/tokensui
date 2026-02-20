import { Button } from '@/registry/default/ui/button/radix';
import { UserPen } from 'lucide-react';

export default function ButtonDemo() {
  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="xs">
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
      </div>
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon-xs">
          <UserPen />
        </Button>
        <Button variant="outline" size="icon-sm">
          <UserPen />
        </Button>
        <Button variant="outline" size="icon">
          <UserPen />
        </Button>
        <Button variant="outline" size="icon-lg">
          <UserPen />
        </Button>
      </div>
    </div>
  );
}
