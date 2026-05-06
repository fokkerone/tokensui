'use client';

import { Meshball } from '@/registry/default/ui/meshball';

export default function MeshballMinimal() {
  return (
    <div className="flex items-center justify-center rounded-2xl bg-black p-6">
      <Meshball
        size={400}
        nodeCount={80}
        radius={150}
        rotationSpeed={0.0005}
        connectionThreshold={0.32}
      />
    </div>
  );
}
