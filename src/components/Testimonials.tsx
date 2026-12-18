import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import review1 from "@/assets/home/reviews/review-1.jpg";
import review2 from "@/assets/home/reviews/review-2.jpg";
import review3 from "@/assets/home/reviews/review-3.jpg";
import review4 from "@/assets/home/reviews/review-4.jpg";
import review5 from "@/assets/home/reviews/review-5.jpg";
import review6 from "@/assets/home/reviews/review-6.jpg";
import review7 from "@/assets/home/reviews/review-7.jpg";
import review8 from "@/assets/home/reviews/review-8.jpg";

// Real customer messages (screenshots), shown one at a time inside a phone frame.
const reviews = [review1, review6, review7, review2, review3, review5, review8, review4];

const Testimonials = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % reviews.length), 4500);
    return () => window.clearInterval(t);
  }, [paused]);

  const goTo = (k: number) => {
    setPaused(true);
    setI((k + reviews.length) % reviews.length);
  };

  return (
    <div>
      <div className="flex items-center justify-center gap-2 md:gap-10">
        <button onClick={() => goTo(i - 1)} className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-turquoise text-white shadow-elegant hover:bg-turquoise/85 hover:scale-105 transition flex items-center justify-center shrink-0" aria-label="ההמלצה הקודמת">
          <ArrowRight className="w-6 h-6" />
        </button>
        <div
          className="relative w-[240px] sm:w-[280px] md:w-[320px] h-[490px] sm:h-[570px] md:h-[640px] rounded-[3rem] bg-neutral-900 p-3 shadow-2xl shrink-0"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            // RTL: swiping left moves forward
            if (Math.abs(dx) > 40) goTo(dx < 0 ? i + 1 : i - 1);
          }}
        >
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-neutral-900 rounded-b-2xl z-10" />
          <div className="w-full h-full rounded-[2.4rem] bg-[#efe7dd] overflow-y-auto pt-8 px-2 pb-4 flex flex-col">
            {reviews.map((src, k) => (
              <img
                key={k}
                src={src}
                alt={`המלצה של מתאמנת ${k + 1}`}
                className={`w-full rounded-xl shadow my-auto animate-fade-in ${k === i ? "block" : "hidden"}`}
              />
            ))}
          </div>
        </div>
        <button onClick={() => goTo(i + 1)} className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-turquoise text-white shadow-elegant hover:bg-turquoise/85 hover:scale-105 transition flex items-center justify-center shrink-0" aria-label="ההמלצה הבאה">
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>
      <div className="flex justify-center gap-2 mt-6">
        {reviews.map((_, k) => (
          <button
            key={k}
            aria-label={`המלצה ${k + 1}`}
            onClick={() => goTo(k)}
            className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-turquoise" : "w-2.5 bg-turquoise/30"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
