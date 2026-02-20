import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/default/ui/carousel/base";

const ProductCarousel: React.FC = () => {
  return (
    <div className="space-y-4">
      <Carousel className="w-full">
        <CarouselContent>
          {[3, 4, 5].map((i) => (
            <CarouselItem key={i}>
              <div className="aspect-square relative overflow-hidden rounded-xl bg-gray-100">
                <Image
                  src={`/media/ecommerce/samba${i}.webp`}
                  alt={`Product image ${i}`}
                  layout="fill"
                  objectFit="cover"
                  className="w-full h-full object-center object-cover"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <div className="grid grid-cols-4 gap-4">
        {[3, 4, 5].map((i) => (
          <div
            key={i}
            className="aspect-square relative overflow-hidden rounded-lg bg-gray-100 cursor-pointer transition-all duration-300 hover:ring-2 hover:ring-black"
          >
            <Image
              src={`/media/ecommerce/samba${i}.webp`}
              alt={`Thumbnail ${i}`}
              layout="fill"
              objectFit="cover"
              className="w-full h-full object-center object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export { ProductCarousel };
