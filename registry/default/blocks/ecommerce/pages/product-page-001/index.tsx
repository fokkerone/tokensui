import { CallToAction } from "./components/calltoaction";
import { ProductDetails } from "./components/details";
import { MoreProducts } from "./components/more-products";
import { ProductCarousel } from "./components/product-carousel";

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
