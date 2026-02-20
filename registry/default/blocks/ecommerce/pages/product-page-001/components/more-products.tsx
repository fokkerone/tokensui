import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/default/ui/carousel/base";

export const MoreProducts: React.FC = () => {
  return (
    <div className="mt-24">
      <h2 className="text-4xl font-bold mb-8">You May Also Like</h2>
      <Carousel className="w-full">
        <CarouselContent>
          {[3, 4, 5, 3, 4, 5].map((product) => (
            <CarouselItem key={product} className="md:basis-1/2 lg:basis-1/3">
              <div className="group cursor-pointer p-4">
                <div className="aspect-square relative mb-4 bg-gray-100 rounded-xl overflow-hidden">
                  <Image
                    src={`/media/ecommerce/samba${product}.webp`}
                    alt={`Product ${product}`}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-semibold text-xl">
                  Essential Product {product}
                </h3>
                <p className="text-gray-600 mt-1 text-lg font-medium">$39.99</p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};
