import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import review1 from "@/assets/home/reviews/review-1.jpg";
import review2 from "@/assets/home/reviews/review-2.jpg";
import review3 from "@/assets/home/reviews/review-3.jpg";
import review4 from "@/assets/home/reviews/review-4.jpg";
import review5 from "@/assets/home/reviews/review-5.jpg";
import review6 from "@/assets/home/reviews/review-6.jpg";
import review7 from "@/assets/home/reviews/review-7.jpg";
import review8 from "@/assets/home/reviews/review-8.jpg";

// Real customer messages. `quote` is a short excerpt for the highlight layouts,
// `text` is the customer's own words as written (Dina's replies are left out).
type Review = { img: string; quote: string; text: string };

export const reviews: Review[] = [
  {
    img: review1,
    quote: "היום שאלו אותי אם עשיתי בוטוקס.. מיותר לציין שלא",
    text: "ברכות\nהיום שאלו אותי אם עשיתי בוטוקס..\nמיותר לציין שלא\nאבל זה אומר שאני עושה משהו ממש נכון וטוב לפנים שלי\nתודה דינה!!!! 🥰",
  },
  {
    img: review6,
    quote: "שמתי לב שממש חזרתי להראות כמו בשנות ה-20 שלי",
    text: "תדעי לך שהשבת שמתי לב שממש חזרתי להראות כמו בשנות ה-20 שלי חחח ממש מזהה את עצמי חחח\nאיזה כיף זה !!\nוהכי מטורף שזה בלי שום זריקות בלי כלום\nביום שישי מישהי הייתה בהלם שאני בכלל אמא לילדים ..",
  },
  {
    img: review7,
    quote: "הקורס שלך פשוט שלמות של קורס",
    text: "היי דינה מה קורה ? 🥰 אני חייבת לציין שהקורס שלך פשוט שלמות של קורס שנותן מענה מדוייק לכל מה שהייתי צריכה כדי לשפר את מראה הפנים גם מבחינת איכות התרגילים וגם מבחינת העובדה שהכל כל כך מדוייק וזורם ושאפשר לקבל תוצאות מושלמות ומדוייקות מבלי להתעסק שעות מול המראה בתרגילים מהיוטיוב שאין עליהם שום בקרה ועלולים לגרום לנזק, הקורס שלך הוא הקורס המושלם לקבלת תוצאות אידיאליות ומושלמות בדיוק כמו שצריך. אני ממליצה לכל אישה שרוצה לשפר את מראה הפנים ולהשיג מקסימום תוצאות שיחסכו ממנה טיפולים פולשניים בעתיד, תודה עלייך ! ❤️❤️🙏🏻🙏🏻",
  },
  {
    img: review2,
    quote: "תראי איך הגבה למעלה. הפנים נראות מלאות זוהרות",
    text: "תראי איזה קטע .. אני רגילה שאני מצלמת את עצמי התרגלתי לעצמי דרך המראה ואז פתאום גיסתי שולחת לי תמונה שצילמו אותי בלי שידעתי באירוע ..ופתאום ראיתי את זה אפילו יותר ..\nהפנים נראות וואו חחח\nאני לא מדמיינת נכון ? 😂\nתראי איך הגבה למעלה. הפנים נראות מלאות זוהרות",
  },
  {
    img: review3,
    quote: "גם אצלי אותו הדבר – בטוחים שאני מזריקה בוטוקס וחומצות 😂",
    text: "גם אצלי אותו הדבר בטוחים שאני מזריקה בוטוקס וחומצות 😂 חבל שאין מודעות יותר גדולה ובמקום זה הן מושפעות מכל מיני פרסומות של מרפאות שמוכרות הזרקות",
  },
  {
    img: review5,
    quote: "חוסך מלא כסף, חוסך כאב – תוצאות בטוחות ויפות שנשארות",
    text: "יש לזה כל כך הרבה יתרונות\nא- זמן לעצמך מול המראה זה משחרר מלא דברים בלי קשר לפנים, זה עושה טיפול כזה עם עצמי לטובה\nב- חוסך מלא כסף\nג- חוסך כאב (למי שמפחדת ממחטים)\nד- תוצאות בטוחות ויפות שנשארות",
  },
  {
    img: review8,
    quote: "את מקצועית ויסודית ומורה נהדרת 😍",
    text: "היי אני רוצה לומר שאת מקצועית ויסודית ומורה נהדרת 😍 אני צופה בסרטונים ואין לי שאלות.\nאיך אני נהנית !! תודה רבה פשוט כיף",
  },
  {
    img: review4,
    quote: "הקורס מהמם אני מאוהבת בו ❤️",
    text: "הקורס מהמם אני מאוהבת בו ❤️🥰",
  },
];

/* ---------- shared bits ---------- */

const Lightbox = ({ src, onClose }: { src: string | null; onClose: () => void }) => {
  useEffect(() => {
    if (!src) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [src, onClose]);
  if (!src) return null;
  return (
    <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4" onClick={onClose}>
      <img src={src} alt="צילום מסך של ההמלצה" className="max-h-[90vh] max-w-full rounded-2xl shadow-2xl" />
      <button className="absolute top-4 left-4 w-11 h-11 rounded-full bg-white text-2xl" aria-label="סגירה" onClick={onClose}>
        ×
      </button>
    </div>
  );
};

const Dots = ({ api, count }: { api?: CarouselApi; count: number }) => {
  const [sel, setSel] = useState(0);
  useEffect(() => {
    if (!api) return;
    const on = () => setSel(api.selectedScrollSnap());
    on();
    api.on("select", on);
    api.on("reInit", on);
  }, [api]);
  return (
    <div className="flex justify-center gap-2 mt-6">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          aria-label={`המלצה ${i + 1}`}
          onClick={() => api?.scrollTo(i)}
          className={`h-2.5 rounded-full transition-all ${i === sel ? "w-8 bg-turquoise" : "w-2.5 bg-turquoise/30"}`}
        />
      ))}
    </div>
  );
};

// Slow auto-advance that pauses while the visitor interacts.
const useAutoplay = (api: CarouselApi | undefined, ms = 6000) => {
  useEffect(() => {
    if (!api) return;
    let t = window.setInterval(() => api.scrollNext(), ms);
    const stop = () => window.clearInterval(t);
    api.on("pointerDown", stop);
    return stop;
  }, [api, ms]);
};

const rtlOpts = { align: "start" as const, loop: true, direction: "rtl" as const };
const Arrows = () => (
  <>
    <CarouselPrevious className="hidden md:flex -right-5 left-auto" />
    <CarouselNext className="hidden md:flex -left-5 right-auto" />
  </>
);

const QuoteMark = ({ className = "" }: { className?: string }) => (
  <span aria-hidden className={`he-serif leading-none text-turquoise/30 ${className}`}>”</span>
);

/* ---------- A: recommended — highlight quote + real screenshot, as a carousel ---------- */

export const TestimonialsHighlightCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [open, setOpen] = useState<string | null>(null);
  useAutoplay(api, 7000);
  return (
    <div className="relative max-w-5xl mx-auto">
      <Carousel dir="rtl" setApi={setApi} opts={rtlOpts}>
        <CarouselContent>
          {reviews.map((r, i) => (
            <CarouselItem key={i} className="basis-full md:basis-full lg:basis-full">
              <div className="bg-white rounded-[2rem] shadow-elegant p-6 md:p-10 grid md:grid-cols-5 gap-6 md:gap-10 items-center h-full">
                <div className="md:col-span-3 text-center md:text-right">
                  <QuoteMark className="text-8xl block -mb-8" />
                  <p className="he-serif text-2xl md:text-4xl font-bold leading-snug">{r.quote}</p>
                  <p className="text-muted-foreground mt-5">מתוך הודעה של מתאמנת</p>
                </div>
                <button onClick={() => setOpen(r.img)} className="md:col-span-2 group" aria-label="הגדלת צילום המסך">
                  <div className="bg-muted rounded-2xl p-2 max-h-72 overflow-hidden relative">
                    <img src={r.img} alt="צילום מסך של ההמלצה" loading="lazy" className="w-full rounded-xl" />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-muted to-transparent" />
                  </div>
                  <span className="text-sm text-turquoise font-semibold mt-2 inline-block group-hover:underline">לצילום המלא ←</span>
                </button>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <Arrows />
      </Carousel>
      <Dots api={api} count={reviews.length} />
      <Lightbox src={open} onClose={() => setOpen(null)} />
    </div>
  );
};

/* ---------- B: carousel of the screenshots as they are ---------- */

export const TestimonialsScreenshotCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [open, setOpen] = useState<string | null>(null);
  useAutoplay(api, 5000);
  return (
    <div className="relative max-w-6xl mx-auto">
      <Carousel dir="rtl" setApi={setApi} opts={rtlOpts}>
        <CarouselContent>
          {reviews.map((r, i) => (
            <CarouselItem key={i} className="basis-[85%] sm:basis-1/2 lg:basis-1/3">
              <button onClick={() => setOpen(r.img)} className="block w-full h-[26rem] bg-white rounded-3xl p-3 shadow-soft overflow-hidden">
                <img src={r.img} alt="צילום מסך של ההמלצה" loading="lazy" className="w-full h-full object-contain object-top rounded-2xl" />
              </button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <Arrows />
      </Carousel>
      <Dots api={api} count={reviews.length} />
      <Lightbox src={open} onClose={() => setOpen(null)} />
    </div>
  );
};

/* ---------- C: designed quote cards with the full text ---------- */

export const TestimonialsQuoteCards = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="relative max-w-6xl mx-auto">
      <Carousel dir="rtl" setApi={setApi} opts={rtlOpts}>
        <CarouselContent>
          {reviews.map((r, i) => (
            <CarouselItem key={i} className="basis-[88%] sm:basis-1/2 lg:basis-1/3">
              <div className={`h-full rounded-3xl p-7 flex flex-col shadow-soft ${i % 2 ? "bg-soft-pink/50" : "bg-white"}`}>
                <QuoteMark className="text-7xl -mb-6" />
                <p className="text-lg leading-relaxed whitespace-pre-line flex-1 line-clamp-[10]">{r.text}</p>
                <div className="flex items-center justify-between mt-5 pt-4 border-t border-border/60">
                  <span className="text-gold text-lg">★★★★★</span>
                  <button onClick={() => setOpen(r.img)} className="text-sm text-turquoise font-semibold hover:underline">
                    לצילום המקורי
                  </button>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <Arrows />
      </Carousel>
      <Dots api={api} count={reviews.length} />
      <Lightbox src={open} onClose={() => setOpen(null)} />
    </div>
  );
};

/* ---------- D: phone frame cycling through the screenshots ---------- */

export const TestimonialsPhone = () => {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % reviews.length), 4500);
    return () => window.clearInterval(t);
  }, [paused]);
  const go = (d: number) => {
    setPaused(true);
    setI((x) => (x + d + reviews.length) % reviews.length);
  };
  return (
    <div className="flex items-center justify-center gap-2 md:gap-10">
      <button onClick={() => go(-1)} className="w-11 h-11 rounded-full bg-white shadow-soft text-xl shrink-0" aria-label="הקודמת">→</button>
      <div className="relative w-[240px] sm:w-[280px] md:w-[320px] h-[490px] sm:h-[570px] md:h-[640px] rounded-[3rem] bg-neutral-900 p-3 shadow-2xl shrink-0">
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-neutral-900 rounded-b-2xl z-10" />
        <div className="w-full h-full rounded-[2.4rem] bg-[#efe7dd] overflow-y-auto pt-8 px-2 pb-4 flex flex-col">
          {reviews.map((r, k) => (
            <img
              key={k}
              src={r.img}
              alt="צילום מסך של ההמלצה"
              className={`w-full rounded-xl shadow my-auto ${k === i ? "block" : "hidden"}`}
            />
          ))}
        </div>
      </div>
      <button onClick={() => go(1)} className="w-11 h-11 rounded-full bg-white shadow-soft text-xl shrink-0" aria-label="הבאה">←</button>
    </div>
  );
};

/* ---------- E: key sentence large, full screenshot small, in a grid ---------- */

export const TestimonialsHighlightGrid = () => {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
      {reviews.map((r, i) => (
        <div key={i} className="bg-white rounded-3xl shadow-soft p-6 flex gap-5 items-center">
          <div className="flex-1">
            <QuoteMark className="text-6xl block -mb-5" />
            <p className="he-serif text-xl md:text-2xl font-bold leading-snug">{r.quote}</p>
          </div>
          <button onClick={() => setOpen(r.img)} className="w-28 md:w-32 shrink-0" aria-label="הגדלת צילום המסך">
            <div className="h-32 md:h-36 overflow-hidden rounded-xl bg-muted p-1">
              <img src={r.img} alt="" loading="lazy" className="w-full rounded-lg" />
            </div>
            <span className="text-xs text-turquoise font-semibold">לצילום המלא</span>
          </button>
        </div>
      ))}
      <Lightbox src={open} onClose={() => setOpen(null)} />
    </div>
  );
};
