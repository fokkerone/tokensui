import type { Metadata } from "next";
import { MegaMenuContent } from "@/components/layout/megamenu";

export const metadata: Metadata = {
  title: "All Components",
  description: "Overview of all Base UI components.",
};

export default function ComponentsPage() {
  return (
    <div className="min-h-screen bg-(--mainnav-bg)">
      <MegaMenuContent />
    </div>
  );
}
