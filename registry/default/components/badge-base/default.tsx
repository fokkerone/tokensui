import { Badge } from '@/registry/default/ui/badge/base';

export default function BadgeDemo() {
  return (
    <div className="flex items-center gap-4">
      <Badge size="xl">Primary</Badge>
      <Badge variant="secondary" size="xl">
        Secondary
      </Badge>
      <Badge variant="outline" size="xl">
        Outline
      </Badge>
      <Badge variant="destructive" size="xl">
        Destructive
      </Badge>
      <Badge variant="success" size="xl">
        Success
      </Badge>
      <Badge variant="warning" size="xl">
        Warning
      </Badge>
      <Badge variant="info" size="xl">
        Info
      </Badge>
    </div>
  );
}
