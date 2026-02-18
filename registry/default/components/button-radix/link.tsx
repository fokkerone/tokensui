import Link from 'next/link';
import { Button } from '@/registry/default/ui/button/radix';

export default function ButtonDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Button variant="link" asChild>
        <Link href="#">Solid</Link>
      </Button>
      <Button variant="link">
        <Link href="#">Dashed</Link>
      </Button>
      <Button>
        <Link href="#">Underlined - Solid</Link>
      </Button>
      <Button variant="link">
        <Link href="#">Underlined - Dashed</Link>
      </Button>
    </div>
  );
}
