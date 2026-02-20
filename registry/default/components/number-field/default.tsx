'use client';

import { NumberField, NumberFieldScrubArea } from '@/registry/default/ui/number-field/base';

export default function NumberFieldDefault() {
  return (
    <div className="space-y-2">
      <NumberField className="mx-auto" defaultValue={5} min={0} max={100}>
        <NumberFieldScrubArea>Amount</NumberFieldScrubArea>
      </NumberField>
    </div>
  );
}
