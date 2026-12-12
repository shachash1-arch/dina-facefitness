import { Button } from "@/components/ui/button";
import heroImage from "@/assets/dina-hero-image.jpg";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const openPaymentPage = () => {
    window.open(
      "https://pay.grow.link/f6f456002c02374a1359e1962bbbbeca-MjA1NjI4OQ",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Dina Face Fitness - אימון פנים טבעי"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-soft opacity-80"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-foreground leading-tight">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              No Surgery Face Lift
            </span>
            <br />
            <span className="font-playfair text-muted-foreground text-4xl md:text-6xl" dir="rtl" lang="he">עייפה ממראה עייף?</span>
            <br />
            <span className="font-playfair text-muted-foreground text-4xl md:text-6xl" dir="rtl" lang="he">גלי ליפטינג טבעי לפנים - בלי בוטוקס!</span>
          </h1>

          {/* פסקה 1 — כחול */}
          <p className="text-2xl md:text-3xl text-[#7b9ebd] max-w-3xl mx-auto leading-relaxed font-inter" dir="rtl" lang="he">
            העור התרכך, הלחיים ירדו,
            <br />
            והמראה כבר לא משקפת איך שאת מרגישה מבפנים.
          </p>

          <div
            className="text-center mb-8 animate-fade-in"
            style={{ animationDelay: "300ms" }}
          >
            {/* פסקה 2 — כחול */}
            <p className="text-xl text-[#7b9ebd] mb-6 leading-loose" dir="rtl" lang="he">
              ואז מתחילות לרוץ המחשבות…
              <br />
              אולי אני צריכה הזרקות? אולי זה פשוט הגיל? אולי כבר מאוחר מדי לשנות?
            </p>

            {/* פסקה 3 — כחול-אפור */}
            <p className="text-xl text-[#7b9ebd] mb-6 leading-loose" dir="rtl" lang="he">
              אבל האמת היא — זה לא מאוחר מדי. הפנים שלך לא ״נפלו״,
              <br />
              הן פשוט איבדו חיזוק ותמיכה מבפנים.
              <br /><br />
              יש דרך להרים, לחזק ולפסל את הפנים,
              <br />
              ✗ בלי הזרקות, ✗ בלי בוטוקס — רק בעזרת תרגול נכון עם השרירים.
            </p>

            {/* פסקה 4 — סגול */}
            <p className="text-xl text-[#b07ab0] mb-6 leading-loose" dir="rtl" lang="he">
              את יכולה להחזיר את הפנים שלך,
              <br />
              להרגיש את העור מתוח יותר, את הלחיים מלאות ומעוצבות,
              <br />
              ולראות את עצמך במראה כפי שאת מרגישה מבפנים.
            </p>

            {/* פסקה 5 — ורוד */}
            <p className="text-xl text-[#e8a0a0] mb-6 leading-loose" dir="rtl" lang="he">
              <span className="font-semibold">✔ תרגול פשוט בבית</span>{" "}
              <span className="font-semibold">✔ מתאים לכל גיל</span>{" "}
              <span className="font-semibold">✔ תוצאות שנראות לעין</span>
              <br /><br />
              <span className="font-bold text-foreground">אז… מה את בוחרת?</span>
              <br />
              להסתכל במראה ולראות את עצמך משתנה, או להמשיך לקבל את המצב כמו שהוא?
            </p>
          </div>

          {/* מחיר קורס – עם מחיר קודם בקו מחוק */}
          <div className="flex flex-col items-center justify-center mb-8 mt-2">
            <div className="mb-4 text-xl font-inter text-center">
              מחיר מיוחד לנרשמות עכשיו{" "}
              <span className="font-extrabold text-turquoise">229 ₪</span>{" "}
              במקום{" "}
              <span className="line-through text-muted-foreground">279 ₪</span>
            </div>
            <Button
              variant="hero"
              size="xl"
              className="font-playfair text-xl px-12 py-6 rounded-full shadow-glow"
              onClick={openPaymentPage}
            >
              הצטרפי עכשיו לקורס No Surgery Face Lift
            </Button>
            <div className="mt-4">
              <Link to="/free-lesson" className="inline-flex items-center gap-2 font-inter font-semibold text-turquoise border-2 border-turquoise/60 hover:bg-turquoise/10 rounded-full px-8 py-3 transition-colors">
                ▶ לצפייה בשיעור ניסיון חינם
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground justify-center">
            <div className="w-2 h-2 bg-turquoise rounded-full animate-pulse"></div>
            <div className="font-inter text-sm flex gap-1">
              <span
                className="inline-block animate-pulse-scale"
                style={{ animationDelay: "0s" }}
              >
                בלי זריקות
              </span>
              <span>•</span>
              <span
                className="inline-block animate-pulse-scale"
                style={{ animationDelay: "2s" }}
              >
                בלי טיפולים פולשניים
              </span>
              <span>•</span>
              <span
                className="inline-block animate-pulse-scale"
                style={{ animationDelay: "4s" }}
              >
                תוצאות טבעיות
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements for visual appeal */}
      <div className="absolute top-20 right-10 w-20 h-20 bg-soft-pink/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 left-16 w-32 h-32 bg-turquoise/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-gold/15 rounded-full blur-lg animate-pulse delay-500"></div>
    </section>
  );
};

export default HeroSection;
