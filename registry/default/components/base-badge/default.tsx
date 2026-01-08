import { Badge } from '@/registry/default/ui/badge/base';

export default function BadgeDemo() {
  return (
    <div className="flex items-center gap-4">
      <h1>Base Badges</h1>
      <Badge>Badge Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
    </div>
  );
}
