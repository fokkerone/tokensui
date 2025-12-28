import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/registry/default/ui/accordion';
import { Button } from '@/registry/default/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/registry/default/ui/carousel';
import { RadioGroup, RadioGroupItem } from '@/registry/default/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/registry/default/ui/select';
import { ArrowRight, Heart, Minus, Plus, RefreshCw, Star, Truck } from 'lucide-react';
import { CallToAction } from './components/calltoaction';
import { ProductDetails } from './components/details';
import { MoreProducts } from './components/more-products';
import { ProductCarousel } from './components/product-carousel';

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 font-sans">
      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <ProductCarousel />
          {/* Product Details */}
          <ProductDetails />
        </div>

        {/* Product Recommendations */}
        <MoreProducts />

        {/* Call to Action */}
        <CallToAction />
      </main>
    </div>
  );
}
