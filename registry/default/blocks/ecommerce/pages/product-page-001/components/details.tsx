import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/default/ui/accordion/radix";
import { Button } from "@/registry/default/ui/button/radix";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/registry/default/ui/radio-group/____radix";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select/radix";
import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  Star,
  Truck,
} from "lucide-react";

/**
 * ProductDetails Component
 *
 * Displays comprehensive product information including title, pricing, reviews,
 * and interactive selection options for an e-commerce product page.
 *
 * @component
 * @returns {JSX.Element} A detailed product view with color, size, and quantity selectors
 *
 * @description
 * This component renders a complete product details section featuring:
 * - Product title and description
 * - Star ratings and review count
 * - Price display
 * - Color selection via radio buttons
 * - Size selection via dropdown
 * - Quantity selector with increment/decrement controls
 * - Add to cart and wishlist functionality
 * - Shipping and returns information
 * - Accordion sections for product details, care instructions, and shipping info
 *
 * @example
 * ```tsx
 * <ProductDetails />
 * ```
 */

const ProductDetails: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-5xl font-bold mb-2 tracking-tight">
          Essential Cotton T-Shirt
        </h1>
        <p className="text-2xl font-light text-gray-500">Comfort meets style</p>
      </div>

      <div className="flex items-center space-x-2">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className="w-6 h-6 fill-yellow-400 stroke-yellow-400"
            />
          ))}
        </div>
        <span className="text-lg font-medium text-gray-500">(125 reviews)</span>
      </div>

      <p className="text-4xl font-bold">$49.99</p>

      <p className="text-xl text-gray-600 leading-relaxed">
        Our Essential Cotton T-Shirt is the perfect blend of comfort and style.
        Made from 100% organic cotton, it's soft, breathable, and designed to
        last. An everyday staple that elevates your casual wardrobe.
      </p>

      {/* Color Selection */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Color</h3>
        <RadioGroup defaultValue="white" className="flex gap-3">
          {["white", "black", "gray", "blue"].map((color) => (
            <RadioGroupItem
              key={color}
              value={color}
              id={`color-${color}`}
              className={`w-12 h-12 rounded-full bg-${color === "white" ? "gray-200" : color}-500 border-2 border-gray-300 cursor-pointer transition-all duration-300 hover:scale-110 focus:ring-4 focus:ring-black`}
            />
          ))}
        </RadioGroup>
      </div>

      {/* Size Selection */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Size</h3>
        <Select>
          <SelectTrigger className="w-full h-12 text-lg">
            <SelectValue placeholder="Select a size" />
          </SelectTrigger>
          <SelectContent>
            {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
              <SelectItem key={size} value={size.toLowerCase()}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Quantity */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="icon">
            <Minus className="w-4 h-4" />
          </Button>
          <span className="text-xl font-semibold">1</span>
          <Button variant="outline" size="icon">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Add to Cart and Wishlist */}
      <div className="flex space-x-4">
        <Button className="flex-1 bg-primary hover:bg-gray-800 dark:text-background py-8 text-xl font-semibold">
          Add to Bag
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="text-gray-500 hover:text-black border-gray-200 w-16 h-16"
        >
          <Heart className="w-8 h-8" />
          <span className="sr-only">Add to Wishlist</span>
        </Button>
      </div>

      {/* Shipping and Returns */}
      <div className="flex items-center space-x-8 text-lg font-medium">
        <div className="flex items-center">
          <Truck className="w-6 h-6 mr-2" />
          Free Shipping
        </div>
        <div className="flex items-center">
          <RefreshCw className="w-6 h-6 mr-2" />
          Free Returns
        </div>
      </div>

      {/* Additional Information */}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="details">
          <AccordionTrigger className="text-xl font-semibold">
            Product Details
          </AccordionTrigger>
          <AccordionContent>
            <ul className="list-disc pl-5 space-y-2 text-lg text-gray-600">
              <li>100% organic cotton</li>
              <li>Regular fit</li>
              <li>Crew neck</li>
              <li>Short sleeves</li>
              <li>Pre-shrunk fabric</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="care">
          <AccordionTrigger className="text-xl font-semibold">
            Care Instructions
          </AccordionTrigger>
          <AccordionContent>
            <ul className="list-disc pl-5 space-y-2 text-lg text-gray-600">
              <li>Machine wash cold</li>
              <li>Tumble dry low</li>
              <li>Do not bleach</li>
              <li>Iron on low heat if needed</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="shipping">
          <AccordionTrigger className="text-xl font-semibold">
            Shipping & Returns
          </AccordionTrigger>
          <AccordionContent>
            <p className="text-lg text-gray-600">
              Free standard shipping on orders over $75. Express shipping
              available at checkout. Returns accepted within 30 days of
              delivery.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export { ProductDetails };
