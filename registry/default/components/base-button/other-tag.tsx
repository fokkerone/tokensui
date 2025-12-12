import { Button } from '@/registry/default/ui/base-button';

export default function Component() {
  return (
    <Button render={<div />} nativeButton={false}>
      Button that can contain complex children
    </Button>
  );
}
