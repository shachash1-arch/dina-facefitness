import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { API_BASE } from "@/lib/supabase";

// Free preview area: the promo video is open to everyone; every course's lessons are listed but locked,
// each with a purchase button (Grow → automatic account + email).
// Paste the Bunny embed URL of the promo video here once it's uploaded (public library, no token auth).
const PROMO_EMBED = "";

interface CatalogCourse {
  id: string; title: string; description: string; image_url: string;
  sales_url: string; coming_soon: boolean; lessons: string[];
}

export default function Preview() {
  const [courses, setCourses] = useState<CatalogCourse[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "הצצה לאזור האישי | Dina Face Fitness";
    fetch(`${API_BASE}/catalog`).then((r) => r.json()).then((j) => setCourses(j.courses || [])).catch(() => setFailed(true));
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-soft">
      <Navigation />
      <main className="max-w-5xl mx-auto px-4 pt-28 pb-10">
        <div className="text-center mb-8">
          <h1 className="font-playfair text-3xl md:text-4xl font-bold mb-3"><span className="bg-gradient-primary bg-clip-text text-transparent">הצצה לאזור האישי</span> <span aria-hidden>✨</span></h1>
          <p className="text-gray-600 max-w-xl mx-auto">10 דקות של תרגול פרקטי לאימון פנים, פתוחות בשבילך. רוצה להמשיך? כל הקורסים מחכים לך כאן למטה.</p>
        </div>

        <div className="mx-auto w-[220px] sm:w-[260px] mb-10">
          <div className="relative w-full rounded-3xl overflow-hidden shadow-elegant bg-black" style={{ aspectRatio: "9 / 16" }}>
            {PROMO_EMBED ? (
              <iframe src={PROMO_EMBED} title="תרגול פרקטי לאימון פנים" className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-primary text-white gap-4">
                <img src="/dina-profile.jpg" alt="" className="w-20 h-20 rounded-full object-cover ring-4 ring-white/80" />
                <p className="font-semibold text-sm">הסרטון יעלה בקרוב</p>
              </div>
            )}
          </div>
          <p className="text-center text-xs text-gray-500 mt-2">▶ שיעור פתוח</p>
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-1">הקורסים</h2>
        <p className="text-muted-foreground mb-5">השיעורים נפתחים מיד אחרי הרכישה, ופרטי הכניסה מגיעים אלייך למייל</p>
        {failed && <p className="text-red-700">לא ניתן לטעון את רשימת הקורסים כרגע. נסי לרענן את הדף.</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {courses.map((c) => (
            <div key={c.id} className="bg-white rounded-3xl shadow-elegant overflow-hidden flex flex-col">
              <div className="bg-gradient-primary h-28 flex items-center justify-center relative">
                {c.image_url
                  ? <img src={c.image_url} alt={c.title} className="w-full h-full object-cover" />
                  : <img src="/dina-profile.jpg" alt="" className="w-20 h-20 rounded-full object-cover ring-4 ring-white/80 shadow-lg" />}
                {c.coming_soon && <span className="absolute top-3 left-3 text-xs bg-white/90 rounded-full px-3 py-1">⏳ בקרוב</span>}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-playfair text-xl font-bold text-foreground mb-1">{c.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{c.description}</p>
                <ul className="space-y-1.5 mb-5">
                  {(c.lessons.length ? c.lessons : [c.coming_soon ? "השיעורים יעלו בקרוב" : "הקורס המלא"]).map((t, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm bg-gray-50 rounded-lg px-3 py-2 text-gray-500">
                      <span aria-hidden>🔒</span><span className="truncate">{t}</span>
                    </li>
                  ))}
                </ul>
                {c.sales_url ? (
                  <a href={c.sales_url} target={c.sales_url.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                    className="mt-auto block text-center w-full bg-gradient-primary hover:shadow-glow text-white py-3 rounded-full font-semibold transition">
                    לרכישה ופתיחת כל השיעורים 🛒
                  </a>
                ) : (
                  <div className="mt-auto text-center w-full bg-muted text-muted-foreground py-3 rounded-full font-semibold">בקרוב ⏳</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-600 mt-10">
          כבר רכשת? <Link to="/login" className="text-turquoise font-medium">כניסה לאזור האישי</Link>
        </p>
      </main>
    </div>
  );
}
