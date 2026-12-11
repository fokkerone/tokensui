import { Input } from '@/registry/default/ui/input/radix';

export default function InputDemo() {
  return (
    <div className="w-80 space-y-6">
      <Input type="text" inputSize="sm" placeholder="Small" />

      <Input type="text" placeholder="Medium" />

      <Input type="text" inputSize="lg" placeholder="Large" />
    </div>
  );
}
