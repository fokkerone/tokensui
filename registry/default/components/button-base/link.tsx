import Link from 'next/link';
import { Button } from '@/registry/default/ui/button/base';

export default function Component() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Button>
        <Link href="#">Solid</Link>
      </Button>
    </div>
  );
}
