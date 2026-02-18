import { Badge } from '@/registry/default/ui/badge/radix';
import { Activity, Mail, Tag } from 'lucide-react';

export default function BadgeDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-4">
        <Badge variant="primary" appearance="ghost">
          <Tag /> Ghost
        </Badge>
        <Badge variant="primary">
          <Mail /> Solid
        </Badge>
        <Badge variant="primary" appearance="light">
          <Activity /> light
        </Badge>
        <Badge variant="primary" appearance="outline">
          <Tag /> outline
        </Badge>
      </div>
    </div>
  );
}
