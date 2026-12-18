import beforeAfter1 from "@/assets/before-after-1.jpg";
import beforeAfter2 from "@/assets/before-after-2.jpg";
import beforeAfter3 from "@/assets/before-after-3.jpg";
import beforeAfter4 from "@/assets/before-after-4.jpg";
import beforeAfter5 from "@/assets/before-after-5.jpg";
import beforeAfter6 from "@/assets/before-after-6.jpg";
import beforeAfter7 from "@/assets/before-after-7.jpg";
import beforeAfter8 from "@/assets/before-after-8.jpg";
import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

// The existing before/after carousel from the old Results section, unchanged visually.
const images = [
  beforeAfter1, beforeAfter2, beforeAfter3, beforeAfter4, beforeAfter5,
  beforeAfter6, beforeAfter7, beforeAfter8,
];
// before-after-9..15 are byte-identical copies of 1..8, so they're left out.

const BeforeAfterCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => setCurrent(api.selectedScrollSnap() + 1));
  }, [api]);

  return (
    <div className="bg-muted rounded-3xl p-3 relative max-w-3xl mx-auto">
      <Carousel
        dir="rtl"
        setApi={setApi}
        opts={{ align: "start", loop: true, containScroll: "keepSnaps", slidesToScroll: 1, direction: "rtl" }}
        className="w-full mx-auto pb-2"
      >
        <CarouselContent className="-ml-0">
          {images.map((src, index) => (
            <CarouselItem key={index} className="basis-full md:basis-full lg:basis-full pl-0">
              <div className="relative aspect-[6/5] rounded-2xl shadow-elegant overflow-hidden flex items-center justify-center bg-background">
                <img
                  src={src}
                  alt={`תוצאות לפני ואחרי ${index + 1}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-contain"
                />
                <div className="absolute top-3 left-3 bg-background/80 px-4 py-2 rounded-full shadow-soft">
                  <span className="font-semibold text-foreground">לפני</span>
                </div>
                <div className="absolute top-3 right-3 bg-turquoise/90 px-4 py-2 rounded-full shadow-soft">
                  <span className="font-semibold text-white">אחרי</span>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex items-center justify-center gap-6 mt-4">
          <CarouselNext className="static translate-x-0 translate-y-0 h-12 w-12 bg-white shadow-soft [&_svg]:h-6 [&_svg]:w-6" />
          <span className="text-muted-foreground min-w-[3.5rem] text-center" dir="ltr">
            {current} / {images.length}
          </span>
          <CarouselPrevious className="static translate-x-0 translate-y-0 h-12 w-12 bg-white shadow-soft [&_svg]:h-6 [&_svg]:w-6" />
        </div>
      </Carousel>
    </div>
  );
};

export default BeforeAfterCarousel;
