import { Badge } from '@/registry/default/ui/badge/base';

export default function BadgeDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center gap-0.5">
        <Badge variant="primary" shape="rounded">
          Primary
        </Badge>
        <Badge variant="secondary" shape="rounded">
          Secondary
        </Badge>
        <Badge variant="secondary" shape="rounded">
          Secondary
        </Badge>
      </div>

      <div className="flex items-center gap-0.5">
        <Badge variant="secondary" shape="rounded" size="lg">
          Secondary
        </Badge>{' '}
        <Badge variant="primary" shape="rounded" size="lg">
          Primary
        </Badge>
        <Badge variant="secondary" shape="rounded" size="lg">
          Secondary
        </Badge>
      </div>
    </div>
  );
}
