import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { API_BASE } from "@/lib/supabase";

// Free preview area: the promo video is open to everyone; every course's lessons are listed but locked,
// each with a purchase button (Grow → automatic account + email).
// Paste the Bunny embed URL of the promo video here once it's uploaded (public library, no token auth).
const PROMO_EMBED = "https://player.mediadelivery.net/embed/847077/8a2fa686-e698-4b3e-b507-3ebe24002486?autoplay=false&loop=false&muted=false&preload=true&responsive=true";

interface CatalogCourse {
  id: string; title: string; description: string; image_url: string;
  sales_url: string; coming_soon: boolean; lessons: string[];
}

export default function Preview() {
  const [courses, setCourses] = useState<CatalogCourse[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "שיעור ניסיון חינם | Dina Face Fitness";
    fetch(`${API_BASE}/catalog`).then((r) => r.json()).then((j) => setCourses(j.courses || [])).catch(() => setFailed(true));
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-soft">
      <Navigation />
      <main className="max-w-5xl mx-auto px-4 pt-28 pb-10">
        <div className="text-center mb-8">
          <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-3"><span className="bg-gradient-primary bg-clip-text text-transparent">שיעור ניסיון חינם</span> <span aria-hidden>🎁</span></h1>
          <p className="text-gray-600 max-w-xl mx-auto">10 דקות תרגול אמיתי, בדיוק כמו בקורס. תתרגלי איתי עכשיו ותרגישי את ההבדל כבר מהפעם הראשונה.</p>
        </div>

        <div className="mx-auto w-[220px] sm:w-[260px] mb-10">
          <div className="relative w-full rounded-3xl overflow-hidden shadow-elegant bg-black" style={{ aspectRatio: "9 / 16" }}>
            {PROMO_EMBED ? (
              <iframe src={PROMO_EMBED} title="תרגול פרקטי לאימון פנים" className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink text-white gap-4">
                <img src="/dina-profile.jpg" alt="" className="w-20 h-20 rounded-full object-cover ring-4 ring-white/80" />
                <p className="font-semibold text-sm">הסרטון יעלה בקרוב</p>
              </div>
            )}
          </div>
          <p className="text-center text-xs text-gray-500 mt-2">▶ שיעור ניסיון פתוח לכולן</p>
        </div>

        {/* 2. how to practise */}
        <section className="bg-white/80 rounded-3xl shadow-soft p-6 mb-8 max-w-2xl mx-auto">
          <h2 className="font-semibold text-lg text-gray-900 mb-3 text-center">איך לתרגל נכון</h2>
          <ul className="grid sm:grid-cols-3 gap-3 text-sm text-gray-700">
            <li className="flex items-start gap-2"><span className="text-xl" aria-hidden>🪞</span><span>תתרגלי מול מראה, כדי לראות שהתנועה מדויקת</span></li>
            <li className="flex items-start gap-2"><span className="text-xl" aria-hidden>🧘‍♀️</span><span>שבי זקוף, עם כתפיים רפויות</span></li>
            <li className="flex items-start gap-2"><span className="text-xl" aria-hidden>💧</span><span>ידיים נקיות ופנים נקיות, בלי איפור</span></li>
          </ul>
        </section>

        {/* 3. about */}
        <section className="flex flex-col sm:flex-row items-center gap-5 bg-white/80 rounded-3xl shadow-soft p-6 mb-8 max-w-2xl mx-auto text-center sm:text-right">
          <img src="/dina-profile.jpg" alt="דינה" className="w-24 h-24 rounded-full object-cover ring-4 ring-turquoise/30 shrink-0" />
          <div>
            <h2 className="font-semibold text-lg text-gray-900 mb-1">נעים להכיר, אני דינה</h2>
            <p className="text-sm text-gray-700 leading-relaxed">מאמנת Face Fitness שלמדה ב-FaceFitness Academy. אני בת 46, ומעולם לא עברתי טיפולים פולשניים. מה שאת רואה על הפנים שלי הוא תוצאה של אימוני פנים בלבד.</p>
          </div>
        </section>

        {/* 4. what you get */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto mb-12">
          {[["✅", "גישה מיידית", "פרטי הכניסה מגיעים למייל תוך דקה"], ["📱", "מכל מכשיר", "צפייה מהטלפון או מהמחשב, בכל זמן"], ["💛", "תמיכה אישית", "אני כאן לכל שאלה"]].map(([i, t, d]) => (
            <div key={t} className="bg-white rounded-2xl shadow-soft p-4 text-center">
              <div className="text-2xl mb-1" aria-hidden>{i}</div>
              <div className="font-semibold text-gray-900">{t}</div>
              <div className="text-xs text-gray-600 mt-1">{d}</div>
            </div>
          ))}
        </section>

        {/* 5. courses */}
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">רוצה להמשיך? כל השיעורים מחכים לך</h2>
        <p className="text-muted-foreground mb-5">השיעורים נפתחים מיד אחרי הרכישה, ופרטי הכניסה מגיעים אלייך למייל</p>
        {failed && <p className="text-red-700">לא ניתן לטעון את רשימת הקורסים כרגע. נסי לרענן את הדף.</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {courses.map((c) => (
            <div key={c.id} className="bg-white rounded-3xl shadow-elegant overflow-hidden flex flex-col">
              <div className="bg-ink h-28 flex items-center justify-center relative">
                {c.image_url
                  ? <img src={c.image_url} alt={c.title} className="w-full h-full object-cover" />
                  : <img src="/dina-profile.jpg" alt="" className="w-20 h-20 rounded-full object-cover ring-4 ring-white/80 shadow-lg" />}
                {c.coming_soon && <span className="absolute top-3 left-3 text-xs bg-white/90 rounded-full px-3 py-1">⏳ בקרוב</span>}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-playfair text-xl font-bold text-foreground mb-1">{c.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{c.description}</p>
                <ul className="space-y-1.5 mb-5">
                  {(c.lessons.length ? c.lessons : [c.coming_soon ? "השיעורים יעלו בקרוב" : "שיעור מלא"]).map((t, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm bg-gray-50 rounded-lg px-3 py-2 text-gray-500">
                      <span aria-hidden>🔒</span><span className="truncate">{t}</span>
                    </li>
                  ))}
                </ul>
                {c.sales_url && !c.coming_soon ? (
                  <a href={c.sales_url} target={c.sales_url.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                    className="mt-auto block text-center w-full bg-gradient-primary hover:shadow-glow text-white py-3 rounded-full font-semibold transition">
                    {c.lessons.length > 1 ? "לרכישה ופתיחת כל השיעורים 🛒" : "לרכישה ופתיחת השיעור 🛒"}
                  </a>
                ) : (
                  <div className="mt-auto text-center w-full bg-muted text-muted-foreground py-3 rounded-full font-semibold">בקרוב ⏳</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-sm text-gray-600 mt-10 space-y-2">
          <p>יש לך שאלה לפני הרכישה? <a href={"mailto:dinafacefitness@gmail.com?subject=" + encodeURIComponent("שאלה לגבי הקורסים")} className="text-turquoise font-medium">כתבי לי</a> 💛</p>
          <p>כבר רכשת? <Link to="/login" className="text-turquoise font-medium">כניסה לאזור האישי</Link></p>
        </div>
      </main>
    </div>
  );
}
