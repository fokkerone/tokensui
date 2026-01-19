import { Badge } from '@/registry/default/ui/badge/base';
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
      <div className="flex items-center gap-2">
        <Badge variant="primary" appearance="ghost" shape="circle" size="lg">
          <Tag /> Ghost
        </Badge>
        <Badge variant="primary" shape="circle" size="lg">
          <Mail /> Solid
        </Badge>
        <Badge variant="primary" appearance="light" shape="circle" size="lg">
          <Activity /> light
        </Badge>
        <Badge variant="primary" appearance="outline" shape="circle" size="lg">
          <Tag /> outline
        </Badge>
      </div>

      <div className="flex items-center gap-px">
        <Badge variant="secondary" appearance="ghost" shape="rounded" size="lg">
          <Tag /> Ghost
        </Badge>
        <Badge variant="secondary" shape="rounded" size="lg">
          <Mail /> Solid
        </Badge>
        <Badge variant="secondary" appearance="light" shape="rounded" size="lg">
          <Activity /> light
        </Badge>
        <Badge variant="secondary" appearance="outline" shape="rounded" size="lg">
          <Tag /> outline
        </Badge>
      </div>
    </div>
  );
}
