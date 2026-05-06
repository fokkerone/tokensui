'use client';

import {
  Meshball,
  MeshballChip,
  MeshballCallout,
  MeshballStatus,
} from '@/registry/default/ui/meshball';

export default function MeshballDefault() {
  return (
    <div className="flex items-center justify-center rounded-2xl bg-black p-6">
      <Meshball size={480} nodeCount={120} radius={175}>
        {/* Top-left: live throughput chip */}
        <div className="absolute left-6 top-16">
          <MeshballChip label="Throughput" value="24.8 TB/s" active />
        </div>

        {/* Top-right: node count callout */}
        <div className="absolute right-4 top-10">
          <MeshballCallout metric="1,247" title="Active Nodes" subtitle="↑ 12% last hour" />
        </div>

        {/* Mid-left: latency */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <MeshballChip label="Latency" value="0.4 ms" />
        </div>

        {/* Mid-right: status */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2">
          <MeshballStatus label="All systems operational" online />
        </div>

        {/* Bottom-left: regions */}
        <div className="absolute bottom-20 left-8">
          <MeshballCallout metric="42" title="Data Centers" subtitle="6 regions online" />
        </div>

        {/* Bottom-right: uptime */}
        <div className="absolute bottom-16 right-6">
          <MeshballChip label="Uptime" value="99.99%" />
        </div>
      </Meshball>
    </div>
  );
}
