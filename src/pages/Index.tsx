import { Gift } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import BeforeAfterCarousel from "@/components/BeforeAfterCarousel";
import Testimonials from "@/components/Testimonials";
import heroImage from "@/assets/dina-hero-image.jpg";
import dina1 from "@/assets/home/dina-1.jpg";
import dina2 from "@/assets/home/dina-2.jpg";
import dina3 from "@/assets/home/dina-3.jpg";
import dina4 from "@/assets/home/dina-4.jpg";
import dina5 from "@/assets/home/dina-5.jpg";
import dina6 from "@/assets/home/dina-6.jpg";
import dina7 from "@/assets/home/dina-7.jpg";
import dina8 from "@/assets/home/dina-8.jpg";


const PAY_URL = "https://pay.grow.link/f6f456002c02374a1359e1962bbbbeca-MjA1NjI4OQ";
const PRICE = "229";
const OLD_PRICE = "279";

const openPay = () => window.open(PAY_URL, "_blank", "noopener,noreferrer");

const CTA = ({ label = "אני רוצה להתחיל להתאמן", className = "" }: { label?: string; className?: string }) => (
  <button
    onClick={openPay}
    className={`bg-gradient-primary text-white font-bold text-lg md:text-xl px-10 py-4 rounded-full shadow-elegant hover:shadow-glow hover:scale-[1.03] transition-all ${className}`}
  >
    {label}
  </button>
);

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-turquoise font-semibold tracking-wide text-sm md:text-base mb-3">{children}</p>
);

const H2 = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`he-serif text-3xl md:text-5xl font-bold text-foreground leading-tight ${className}`}>{children}</h2>
);

const Check = ({ tone = "turquoise" }: { tone?: "turquoise" | "pink" | "gold" }) => {
  const bg = tone === "pink" ? "bg-soft-pink-darker" : tone === "gold" ? "bg-gold" : "bg-turquoise";
  return (
    <span className={`shrink-0 mt-1 w-6 h-6 rounded-full ${bg} text-white flex items-center justify-center text-sm`}>✓</span>
  );
};

const areas = [
  { img: dina6, title: "צוואר וקו הלסת", text: "עבודה על אזור הצוואר, קו הלסת והסנטר." },
  { img: dina3, title: "לחיים ועצמות לחיים", text: "עבודה על שרירי מרכז הפנים." },
  { img: dina7, title: "אזור הפה והשפתיים", text: "טכניקות ממוקדות לעבודה עם השרירים סביב הפה." },
  { img: dina8, title: "אזור העיניים", text: "עבודה מודעת על השרירים שמסביב לעיניים." },
  { img: dina4, title: "המצח ובין הגבות", text: "חיזוק והרפיה בהתאם לצורך." },
  { img: dina5, title: "הכנה לימפטית ויציבה", text: "חלק בלתי נפרד מהעבודה על הפנים והצוואר." },
];

const lessons = [
  { t: "עבודה על המערכת הלימפטית, זרימת הדם והצוואר", d: "תרגילים לשיפור זרימת הדם והלימפה, חיזוק ושיפור אזור הצוואר והדקולטה.", g: "בסיס חשוב לכל התרגול" },
  { t: "השליש התחתון של הפנים", d: "סנטר, שפתיים, לחיים, שרירי לעיסה, אף, קו לסת ותרגילים נגד סנטר כפול.", g: "מיקוד באזור התחתון" },
  { t: "עיניים ומצח", d: "תרגילים מדויקים לחיזוק אזור העיניים, הרמת העפעפיים והחלקת המצח.", g: "מיקוד באזור העליון" },
  { t: "תרגילים ליציבה נכונה", d: "תרגילים לשיפור היציבה, שמשפיעה באופן ישיר על מראה הפנים.", g: "יציבה" },
  { t: "שיעור מלא ללא הסברים", d: "כל התרגילים מהדקולטה ועד קודקוד הראש ברצף אחד – מושלם לתרגול יומי.", g: "שיעור מקיף · 22 דקות" },
];

const bonuses = [
  { t: "תרגילים מתקדמים", d: "תרגילים מורכבים יותר לתוצאות מתקדמות ולשיפור מואץ.", g: "רמה מתקדמת" },
  { t: "תרגילים לאצבעות הרגליים", d: "קשר ישיר לעמוד השדרה וליציבה נכונה." },
  { t: "תרגילים לשרירי רצפת האגן", d: "משפיעים בעקיפין על המראה, היציבה והתחושה הכללית." },
];

const Index = () => (
  <div className="home-he min-h-screen bg-background text-foreground" dir="rtl" lang="he">
    <SEO
      title="No Surgery Face Lift – אימון פנים טבעי עם דינה"
      description="קורס אימון פנים דיגיטלי: 5 שיעורים, 3 שיעורי בונוס ואימון מלא של 22 דקות לכל הפנים והצוואר – בדרך טבעית, ממוקדת ומסודרת."
    />
    <Navigation />

    {/* 1. Hero */}
    <section className="relative pt-28 md:pt-32 pb-12 md:pb-16 bg-gradient-hero overflow-hidden">
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-soft-pink/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-turquoise/10 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
          <div className="text-center lg:text-right space-y-6">
            <p className="font-playfair text-3xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent" dir="ltr">
              No Surgery Face Lift
            </p>
            <h1 className="he-serif text-3xl md:text-5xl font-bold leading-tight">
              הדרך שלך להשקיע בפנים שלך – בצורה טבעית, ממוקדת ומסודרת
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              עור שנראה חלק ורענן יותר, פנים חטובות ומודגשות יותר – בלי אימונים של שעה, בלי עשרות תרגילים ובלי לנחש מה לעשות.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center pt-2">
              <CTA />
              <Link
                to="/free-lesson"
                className="font-semibold text-turquoise border-2 border-turquoise/50 hover:bg-turquoise/10 rounded-full px-7 py-3.5 transition-colors"
              >
                ▶ שיעור ניסיון חינם
              </Link>
            </div>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-2 text-sm">
              {["אימון של 22 דקות", "5 שיעורים + 3 בונוס", "כל אזורי הפנים והצוואר"].map((t) => (
                <span key={t} className="bg-white/80 border border-border rounded-full px-4 py-1.5 shadow-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[12rem] rounded-b-3xl bg-gradient-primary opacity-30" />
            <img
              src={heroImage}
              alt="דינה – No Surgery Face Lift"
              className="relative w-full aspect-[4/5] object-cover object-top rounded-t-[12rem] rounded-b-3xl shadow-elegant"
            />
          </div>
        </div>
      </div>
    </section>

    {/* 2. Why I created the course */}
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-6 max-w-3xl text-center space-y-6 text-lg md:text-xl leading-relaxed">
        <p>
          בדיוק בשביל זה יצרתי את קורס <span className="font-bold text-turquoise">No Surgery Face Lift</span>: כדי ללמד אותך לעבוד נכון עם שרירי הפנים, לשפר את מראה העור והפנים ולהתקדם לעבר התוצאה שאת רוצה, בלי לבזבז שעה שלמה מהיום שלך.
        </p>
        <p className="text-muted-foreground">
          אחרי חמש שנים של תרגול, למידה, ניסיונות וגם לא מעט טעויות בדרך, הבנתי מה באמת עובד, מה חשוב לתרגל ואיך לבנות אימון פנים ממוקד שאפשר להתמיד בו.
        </p>
        <p className="text-muted-foreground">
          את כל הידע, הניסיון והתובנות שצברתי ריכזתי במוצר דיגיטלי אחד – No Surgery Face Lift – כדי שגם את תוכלי ללמוד לעבוד נכון עם שרירי הפנים ולהתאמן בצורה מסודרת וממוקדת.
        </p>
      </div>
    </section>

    {/* 3. Pain points */}
    <section className="py-12 md:py-16 bg-gradient-soft">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-10">
          <H2>כבר ניסית אימוני פנים, אבל היה לך קשה להתמיד?</H2>
          <p className="text-xl text-muted-foreground mt-4">אולי גם את מכירה את זה:</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            "רכשת קורס או צפית בסרטונים, אבל לא ידעת במה להתחיל.",
            "מצאת את עצמך קופצת מתרגיל לתרגיל ומסרטון לסרטון.",
            "לא תמיד ידעת אם את מבצעת את התרגילים נכון.",
            "האימונים היו ארוכים מדי והיה קשה לפנות להם זמן.",
            "לא הייתה לך תוכנית ברורה שאפשר פשוט לפתוח ולעקוב אחריה.",
          ].map((t, i) => (
            <div
              key={t}
              className={`bg-white rounded-2xl p-5 shadow-soft border border-border/60 flex gap-3 items-start ${i === 4 ? "sm:col-span-2 sm:max-w-md sm:mx-auto sm:w-full" : ""}`}
            >
              <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-soft-pink text-soft-pink-darker flex items-center justify-center text-base font-bold">?</span>
              <p className="text-lg">{t}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-xl md:text-2xl font-semibold mt-10 max-w-2xl mx-auto leading-relaxed">
          וכשאין סדר, כשלא יודעים מה לעשות וכמה זמן זה ייקח – קשה מאוד להתמיד.
        </p>
      </div>
    </section>

    {/* 4. What's different */}
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <Eyebrow>השיטה</Eyebrow>
          <H2>בדיוק כאן הקורס שלי שונה</H2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            לא רציתי ליצור עוד אוסף של תרגילים שתצטרכי לחבר בעצמך.
          </p>
          <p className="text-lg md:text-xl leading-relaxed">
            רציתי לבנות עבורך שיטה ברורה, שבה את לומדת לא רק <strong>מה</strong> לעשות, אלא גם <strong>איך</strong> ו<strong>למה</strong>.
          </p>
          <p className="text-lg md:text-xl font-semibold pt-2">לכן הקורס בנוי משני חלקים:</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <div className="rounded-3xl p-8 bg-turquoise/10 border border-turquoise/20">
            <div className="w-12 h-12 rounded-full bg-turquoise text-white flex items-center justify-center text-2xl font-bold mb-4">1</div>
            <h3 className="he-serif text-2xl font-bold mb-3">לימוד והבנה</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              שיעורים מפורטים שבהם תלמדי להכיר את שרירי הפנים, להבין את אופן העבודה הנכון וללמוד כיצד לבצע את הטכניקות בצורה מדויקת ומודעת.
            </p>
          </div>
          <div className="rounded-3xl p-8 bg-soft-pink/60 border border-soft-pink-darker/40">
            <div className="w-12 h-12 rounded-full bg-soft-pink-darker text-white flex items-center justify-center text-2xl font-bold mb-4">2</div>
            <h3 className="he-serif text-2xl font-bold mb-3">אימון מלא ומוכן לביצוע</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              אחרי שלמדת את הטכניקות, יש לך אימון רציף ומסודר של <strong className="text-foreground">22 דקות בלבד</strong>, שבו כל התרגילים כבר מסודרים לפי הסדר.
            </p>
          </div>
        </div>
        <div className="text-center mt-10 space-y-2 text-lg md:text-xl">
          <p className="text-muted-foreground">את לא צריכה לחפש את התרגיל הבא, להרכיב לעצמך תוכנית או לבזבז זמן על סרטונים שונים.</p>
          <p className="font-bold text-2xl text-turquoise">פשוט פותחת את האימון ומתרגלת.</p>
        </div>
      </div>
    </section>

    {/* 5. 22 minutes – areas grid */}
    <section className="py-12 md:py-16 bg-gradient-hero">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <H2>
            22 דקות. <span className="text-turquoise">אימון אחד.</span> כל הפנים.
          </H2>
          <p className="text-lg md:text-xl text-muted-foreground mt-4">
            אימון מקיף שעובר מהדקולטה והצוואר ועד לחלק העליון של הפנים. במהלך האימון נעבוד על:
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((a) => (
            <div key={a.title} className="bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-elegant transition-shadow">
              <img src={a.img} alt={a.title} loading="lazy" className="w-full aspect-square object-cover" />
              <div className="p-5">
                <h3 className="he-serif text-xl font-bold mb-1">{a.title}</h3>
                <p className="text-muted-foreground">{a.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-xl md:text-2xl font-semibold mt-12 max-w-3xl mx-auto leading-relaxed">
          המטרה היא לא לעשות כמה שיותר תרגילים, אלא לדעת לעבוד נכון, במיקוד ובסדר הנכון.
        </p>
      </div>
    </section>

    {/* 6. What you can improve + before/after carousel */}
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="max-w-3xl mx-auto">
          <div className="text-center">
            <H2>מה תוכלי לשפר באמצעות אימון הפנים?</H2>
            <p className="text-lg text-muted-foreground mt-4 mb-6">באמצעות תרגול עקבי ומדויק תוכלי לעבוד על:</p>
            <ul className="grid sm:grid-cols-2 gap-4 text-right">
              {[
                "שיפור מראה העור והחיוניות שלו.",
                "מראה פנים רענן ומטופח יותר.",
                "חיזוק ותפקוד טוב יותר של שרירי הפנים.",
                "מראה מודגש ומוגדר יותר באזור קו הלסת והלחיים.",
                "מודעות להרגלי מתח והחזקה מיותרת של שרירי הפנים.",
                "שיפור השליטה שלך בשרירי הפנים – לדעת מתי להפעיל ומתי להרפות.",
              ].map((t) => (
                <li key={t} className="flex gap-3 items-start text-lg">
                  <Check />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12">
          <BeforeAfterCarousel />
        </div>
        <p className="mt-10 text-center text-muted-foreground bg-muted/60 rounded-2xl px-6 py-4 max-w-3xl mx-auto">
          <strong className="text-foreground">חשוב לי להדגיש:</strong> כל פנים שונות, והתוצאות משתנות מאישה לאישה בהתאם למבנה הפנים, למצב ההתחלתי ולעקביות בתרגול.
        </p>
      </div>
    </section>

    {/* 6b. Testimonials (real screenshots in a phone frame) */}
    <section className="py-12 md:py-16 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <Eyebrow>המלצות</Eyebrow>
          <H2>מה אומרות המתאמנות שלי</H2>
        </div>
        <Testimonials />
      </div>
    </section>

    {/* 7. What's inside */}
    <section className="py-12 md:py-16 bg-gradient-soft">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-10">
          <Eyebrow>תוכן הקורס</Eyebrow>
          <H2>מה מחכה לך בתוך הקורס?</H2>
          <p className="text-xl text-muted-foreground mt-4">5 שיעורים שילוו אותך שלב אחר שלב, ועוד 3 שיעורי בונוס:</p>
        </div>
        <h3 className="text-2xl font-bold mb-4">5 שיעורי הקורס</h3>
        <ol className="grid md:grid-cols-2 gap-4">
          {lessons.map((l, i) => (
            <li key={l.t} className="bg-white rounded-2xl p-5 shadow-soft flex gap-4 items-start">
              <span className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center font-bold text-lg bg-turquoise/15 text-turquoise">
                {i + 1}
              </span>
              <span>
                <span className="block text-sm font-semibold text-muted-foreground">שיעור {i + 1}</span>
                <span className="block text-lg font-bold">{l.t}</span>
                <span className="block text-base text-muted-foreground mt-1">{l.d}</span>
                {"g" in l && l.g && <span className="inline-block mt-2 px-3 py-0.5 rounded-full bg-turquoise/15 text-turquoise text-sm font-semibold">{l.g}</span>}
              </span>
            </li>
          ))}
        </ol>
        <h3 className="text-2xl font-bold mt-10 mb-4">3 שיעורי בונוס</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {bonuses.map((l, i) => (
            <div key={l.t} className="rounded-2xl border-2 border-gold bg-gold/10 p-6 shadow-soft">
              <span className="inline-flex items-center gap-2 rounded-full bg-gold text-white font-bold px-4 py-1">
                <Gift className="w-4 h-4" aria-hidden="true" />
                בונוס {i + 1}
              </span>
              <h4 className="text-xl font-bold mt-4 mb-1">{l.t}</h4>
              <p className="text-base text-muted-foreground">{l.d}</p>
              {"g" in l && l.g && <span className="inline-block mt-3 px-3 py-0.5 rounded-full bg-gold/20 text-foreground text-sm font-semibold">{l.g}</span>}
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-3xl bg-gradient-primary text-white p-6 md:p-8 text-center shadow-elegant">
          <p className="text-xl md:text-2xl font-semibold leading-relaxed">
            בשיעור 5 מחכה לך אימון מלא ורציף של 22 דקות, שמחבר את כל העבודה לתוכנית אחת ברורה.
          </p>
        </div>
      </div>
    </section>

    {/* 8. Imagine */}
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-2">
            <img src={dina2} alt="דינה מתרגלת" loading="lazy" className="w-full max-w-sm mx-auto aspect-square object-cover rounded-[2.5rem] shadow-elegant" />
          </div>
          <div className="lg:col-span-3 space-y-5 text-lg md:text-xl leading-relaxed">
            <H2>תדמייני איך זה יכול להרגיש…</H2>
            <p>תדמייני שאת מסתכלת במראה ורואה פנים שנראות רעננות, חיוניות ומטופחות יותר.</p>
            <p>תדמייני שאת מרגישה בטוחה יותר בעור שלך, אוהבת את מה שאת רואה ולא מחפשת כל הזמן מה לשנות או להסתיר.</p>
            <p>תדמייני שאת יודעת בדיוק איך לעבוד עם שרירי הפנים שלך – בלי לנחש, בלי לחפש תרגילים בכל פעם מחדש ובלי להקדיש שעות מול המסך.</p>
            <p className="text-turquoise font-semibold">רק 22 דקות שבהן את עוצרת הכול, משקיעה בעצמך ועושה משהו טוב בשביל הפנים שלך.</p>
            <p className="font-bold">והכי חשוב? יש לך תוכנית ברורה שאת יודעת איך לבצע ויכולה לשלב בשגרה שלך.</p>
          </div>
        </div>
      </div>
    </section>

    {/* 9. About Dina */}
    <section className="py-12 md:py-16 bg-gradient-hero">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-3 space-y-5 text-lg leading-relaxed order-2 lg:order-1">
            <H2>נעים להכיר, אני דינה.</H2>
            <p>התחלתי ללמוד ולחקור את עולם אימון הפנים מתוך רצון למצוא דרך טבעית ומודעת לטפח את הפנים שלי.</p>
            <p className="text-muted-foreground">
              במשך חמש שנים תרגלתי, למדתי, התנסיתי, בדקתי וגם טעיתי. עם הזמן הבנתי שלא צריך עשרות תרגילים או אימונים ארוכים כדי לעבוד בצורה ממוקדת – צריך להבין את הפנים, להכיר את השרירים ולדעת איך לעבוד איתם.
            </p>
            <p>היום אני מלמדת נשים לעבוד עם שרירי הפנים בצורה מודעת, מקצועית וטבעית.</p>
            <p className="inline-flex items-center gap-2 bg-white rounded-full px-5 py-2 shadow-soft font-semibold">
              🎓 מדריכה בוגרת מוסמכת Face Fitness Academy
            </p>
            <p className="text-muted-foreground">את כל מה שלמדתי וצברתי בדרך הכנסתי לקורס הזה, כדי שגם את תוכלי ליהנות מתהליך לימוד ותרגול מסודר.</p>
          </div>
          <div className="lg:col-span-2 order-1 lg:order-2">
            <img src={dina1} alt="דינה" loading="lazy" className="w-full max-w-sm mx-auto aspect-square object-cover rounded-full shadow-elegant ring-8 ring-white" />
          </div>
        </div>
      </div>
    </section>

    {/* 10. Who it's for */}
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <H2>למי הקורס מתאים – ולמי פחות?</H2>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl p-8 border-2 border-turquoise/30 bg-turquoise/5">
            <h3 className="he-serif text-2xl font-bold mb-6 text-turquoise">הקורס מתאים לך אם:</h3>
            <ul className="space-y-4">
              {[
                "את רוצה לשפר את מראה הפנים והעור בדרך טבעית.",
                "את רוצה ללמוד לעבוד נכון עם שרירי הפנים – גם לחזק וגם להרפות.",
                "את מעוניינת במראה פנים רענן, חיוני ומטופח יותר.",
                "את מחפשת שגרת אימון מסודרת וממוקדת שאפשר לשלב בחיי היומיום.",
                "את רוצה להתחיל להכיר את עולם אימון הפנים. הקורס יכול להתאים מגיל 16 ומעלה.",
              ].map((t) => (
                <li key={t} className="flex gap-3 items-start text-lg">
                  <Check />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl p-8 border-2 border-gold/40 bg-gold/5">
            <h3 className="he-serif text-2xl font-bold mb-6 text-[hsl(40_60%_38%)]">מתי כדאי להמתין או לקבל אישור רפואי לפני שמתחילים?</h3>
            <ul className="space-y-4">
              {[
                "אם יש לך פצעים מוגלתיים, דלקת או זיהום פעיל באזור הפנים – מומלץ להמתין ולקבל הנחיה מרופא עור.",
                "אם יש לך רוזציאה פעילה או עור דלקתי ואדמומי – חשוב להתייעץ עם רופא עור לפני תרגול הכולל מגע או עיסוי.",
                "אם יש לך הרפס פעיל – יש להמתין עד להחלמה מלאה.",
                "אם את מתמודדת עם מחלה הורמונלית או מצב רפואי שמשפיע על העור – מומלץ להתייעץ עם הרופא המטפל ולוודא שהאימון מתאים למצבך.",
                "אם את מתמודדת כעת עם מחלה אונקולוגית או נמצאת בטיפולים – אסור לתרגל בשלב זה. לאחר סיום הטיפולים ניתן לחזור לתרגל באישור הרופא המטפל.",
              ].map((t) => (
                <li key={t} className="flex gap-3 items-start text-lg">
                  <span className="shrink-0 mt-1 w-6 h-6 rounded-full bg-gold text-white flex items-center justify-center text-sm font-bold">!</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 text-center text-muted-foreground max-w-3xl mx-auto">
          הקורס הוא תוכנית אימון וטיפוח ואינו תחליף לייעוץ או לטיפול רפואי. במקרה של ספק, חשוב לקבל אישור רפואי לפני תחילת התרגול.
        </p>
      </div>
    </section>

    {/* 11. Instead of wasting hours */}
    <section className="pt-12 md:pt-16 pb-10 md:pb-12 bg-gradient-soft">
      <div className="container mx-auto px-6 max-w-3xl text-center space-y-6 text-lg md:text-xl leading-relaxed">
        <H2>במקום לבזבז שעות על חיפוש תרגילים – יש לך שיטה מסודרת</H2>
        <p className="text-muted-foreground">
          במקום לקפוץ מסרטון לסרטון, לנסות תרגילים אקראיים ולתהות אם את בכלל עושה אותם נכון, יש לך תוכנית ברורה שמובילה אותך שלב אחר שלב.
        </p>
        <p>את יודעת בדיוק מה לעשות, באיזה סדר ואיך לבצע כל תרגיל.</p>
        <p className="text-muted-foreground">
          במקום להקדיש שעה שלמה לאימון ולחפש בכל פעם מה לתרגל, את מקבלת אימון פנים ממוקד של 22 דקות, שמכסה את כל אזורי הפנים והצוואר.
        </p>
        <p>כל הידע, ההסברים והתרגול כבר מחכים לך במקום אחד.</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {["פחות חיפוש", "פחות ניחושים", "יותר מיקוד"].map((t, i) => (
            <span key={t} className={`rounded-full px-6 py-2 font-bold ${i === 2 ? "bg-turquoise text-white" : "bg-white text-foreground shadow-soft"}`}>
              {t}
            </span>
          ))}
        </div>
        <p className="font-semibold pt-2">עכשיו נשאר לך רק לפנות לעצמך 22 דקות ולהתחיל להשקיע בעצמך.</p>
      </div>
    </section>

    {/* 12. Final CTA */}
    <section className="pt-4 md:pt-6 pb-4 md:pb-6">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="rounded-[2.5rem] bg-white shadow-elegant border border-border/60 p-8 md:p-12 text-center">
          <H2>מוכנה להתחיל להשקיע בעצמך?</H2>
          <p className="text-xl text-muted-foreground mt-4 mb-8">כל מה שאת צריכה כדי להתחיל נמצא במקום אחד:</p>
          <ul className="space-y-3 text-lg text-right max-w-md mx-auto mb-10">
            {[
              "5 שיעורים + 3 שיעורי בונוס.",
              "אימון פנים מלא של 22 דקות.",
              "הסברים והדגמות מפורטות.",
              "עבודה על כל אזורי הפנים והצוואר.",
              "טכניקות מתקדמות ובונוסים.",
            ].map((t) => (
              <li key={t} className="flex gap-3 items-start">
                <Check />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="text-lg text-muted-foreground">ההשקעה שלך בקורס No Surgery Face Lift:</p>
          <p className="my-3">
            <span className="text-5xl font-extrabold text-turquoise">{PRICE} ₪</span>
            <span className="text-2xl text-muted-foreground line-through mr-3">{OLD_PRICE} ₪</span>
          </p>
          <CTA className="mt-4 w-full sm:w-auto" />
          <div className="mt-10 space-y-2 text-lg">
            <p>אל תחכי לרגע שבו יהיה לך יותר זמן.</p>
            <p className="font-semibold">תתחילי עם 22 דקות שאת מקדישה לעצמך.</p>
            <p className="text-turquoise font-bold pt-3">פחות תרגילים, יותר מיקוד. יותר הבנה, יותר מודעות, יותר השקעה בעצמך</p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Index;
