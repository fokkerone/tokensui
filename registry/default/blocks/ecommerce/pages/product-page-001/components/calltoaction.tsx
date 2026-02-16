import { Button } from "@/registry/default/ui/button/radix";
import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  Star,
  Truck,
} from "lucide-react";

const CallToAction: React.FC = () => {
  return (
    <div className="mt-24 text-center">
      <h2 className="text-5xl font-bold mb-6">Explore the Collection</h2>
      <Button
        variant="outline"
        size="lg"
        className="text-xl py-8 px-12 font-semibold"
      >
        View All Products
        <ArrowRight className="ml-2 w-6 h-6" />
      </Button>
    </div>
  );
};
export { CallToAction };
