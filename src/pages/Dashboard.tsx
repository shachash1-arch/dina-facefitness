import Navigation from "@/components/Navigation";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase, api } from "@/lib/supabase";
import { useAuthErrorHandler } from "@/lib/useCourseAuth";

interface Course { id: string; title: string; description: string; expires_at: string | null; expired: boolean; coming_soon?: boolean; image_url?: string; }
interface MoreCourse { id: string; title: string; description: string; sales_url: string; coming_soon?: boolean; image_url?: string; }

const fmt = (d: string) => new Date(d).toLocaleDateString("he-IL");

export default function Dashboard() {
  const navigate = useNavigate();
  const onAuthError = useAuthErrorHandler();
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [more, setMore] = useState<MoreCourse[]>([]);
  const [loadError, setLoadError] = useState("");
  const [pwOpen, setPwOpen] = useState(false);
  const [pw, setPw] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const r = await api<{ name: string; courses: Course[]; more?: MoreCourse[]; isAdmin: boolean }>("my-courses");
        setName(r.name); setCourses(r.courses); setMore(r.more || []); setIsAdmin(r.isAdmin);
      } catch (e) {
        if (!(await onAuthError(e))) setLoadError("לא הצלחנו לטעון את הקורסים. נסי לרענן את הדף.");
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = async () => { await supabase.auth.signOut({ scope: "local" }); navigate("/login"); };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg("");
    if (pw.trim().length < 8) { setPwMsg("הסיסמה צריכה להכיל לפחות 8 תווים"); return; }
    const { error } = await supabase.auth.updateUser({ password: pw.trim() });
    if (error) { setPwMsg("לא הצלחנו לשנות את הסיסמה. נסי סיסמה אחרת."); return; }
    setPw(""); setPwMsg("✓ הסיסמה שונתה בהצלחה");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-soft flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-turquoise border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">טוען...</p>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-soft">
      <Navigation />
      <div className="bg-white/80 border-b border-border/50 mt-[72px]">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center gap-4">
          <span className="font-playfair text-lg font-semibold text-foreground">האזור האישי</span>
          <div className="flex items-center gap-5 text-sm font-medium font-inter">
            {isAdmin && <Link to="/admin" className="text-turquoise hover:text-turquoise/80">ניהול לקוחות</Link>}
            <button onClick={() => setPwOpen(!pwOpen)} className="text-muted-foreground hover:text-foreground">שינוי סיסמה</button>
            <button onClick={handleLogout} className="text-muted-foreground hover:text-foreground">התנתקות</button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {pwOpen && (
          <form onSubmit={changePassword} className="mb-10 bg-white rounded-3xl shadow p-6 max-w-md">
            <h3 className="font-semibold text-gray-900 mb-3">סיסמה חדשה</h3>
            <input type="password" dir="ltr" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-turquoise mb-3" placeholder="לפחות 8 תווים" />
            <button className="bg-gradient-primary text-white px-5 py-2 rounded-lg font-semibold hover:shadow-glow">שמירה</button>
            {pwMsg && <p className="mt-3 text-sm text-gray-700">{pwMsg}</p>}
          </form>
        )}

        <div className="mb-8">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-2 flex items-center gap-3">
            <span className="bg-gradient-primary bg-clip-text text-transparent">שלום{name ? `, ${name}` : ""}</span>
            <span aria-hidden>👋</span>
          </h2>
          <p className="text-gray-600">ברוכה הבאה לאזור האישי שלך</p>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-4">הקורסים שלי</h3>
        {loadError && <p className="text-red-700 mb-4">{loadError}</p>}

        {courses.length === 0 && !loadError ? (
          <div className="bg-white rounded-3xl shadow-elegant p-8 text-center">
            <div className="text-6xl mb-4">📚</div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2">אין לך קורסים עדיין</h4>
            <p className="text-gray-600 mb-6">לאחר רכישת קורס, הוא יופיע כאן</p>
            <Link to="/" className="inline-block bg-gradient-primary hover:shadow-glow text-white px-6 py-3 rounded-full font-semibold">לפרטים על הקורס</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {courses.map((c) => (
              <div key={c.id} className="bg-white rounded-3xl shadow-elegant overflow-hidden flex flex-row sm:flex-col">
                <div className={`bg-gradient-primary w-28 shrink-0 sm:w-auto sm:h-40 flex items-center justify-center text-white text-3xl sm:text-4xl overflow-hidden`}>
                  {c.image_url ? <img src={c.image_url} alt={c.title} loading="lazy" className="w-full h-full object-cover" /> : <img src="/dina-profile.jpg" alt="דינה" loading="lazy" className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-4 ring-white/80 shadow-lg" />}
                </div>
                <div className="p-4 sm:p-5 flex-1 min-w-0 flex flex-col">
                  <h4 className="font-playfair text-base sm:text-lg font-bold text-foreground mb-1 sm:mb-2">{c.title}</h4>
                  <p className="text-gray-600 text-xs sm:text-sm mb-1 sm:mb-2 line-clamp-2">{c.description}</p>
                  {c.expires_at && (
                    <p className={`text-xs mb-3 sm:mb-4 ${c.expired ? "text-red-600" : "text-gray-500"}`}>
                      {c.expired ? `הגישה הסתיימה ב-${fmt(c.expires_at)}` : `גישה עד ${fmt(c.expires_at)}`}
                    </p>
                  )}
                  <button disabled={c.expired || c.coming_soon} onClick={() => navigate(`/course/${c.id}`)}
                    className="mt-auto w-full bg-gradient-primary hover:shadow-glow text-white py-2 sm:py-2.5 text-sm sm:text-base rounded-full font-semibold disabled:opacity-40">
                    {c.coming_soon ? "הקורס יעלה בקרוב ⏳" : "צפייה בקורס ▶"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        {more.length > 0 && (
          <section className="mt-10">
            <h3 className="text-xl font-semibold text-gray-900 mb-1">קורסים נוספים</h3>
            <p className="text-muted-foreground mb-4">רוצה להמשיך להתקדם? אלה הקורסים הנוספים שלי</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {more.map((c) => (
                <div key={c.id} className="bg-white rounded-3xl shadow-elegant overflow-hidden flex flex-row sm:flex-col">
                  <div className={`bg-gradient-primary w-28 shrink-0 sm:w-auto sm:h-40 flex items-center justify-center text-white text-3xl sm:text-4xl relative overflow-hidden`}>
                    {c.image_url ? <img src={c.image_url} alt={c.title} loading="lazy" className="w-full h-full object-cover" /> : <img src="/dina-profile.jpg" alt="דינה" loading="lazy" className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-4 ring-white/80 shadow-lg" />}
                    <span className="absolute bottom-2 sm:bottom-auto sm:top-3 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-3 text-[10px] sm:text-xs whitespace-nowrap bg-white/90 rounded-full px-2 sm:px-3 py-0.5 sm:py-1 text-foreground">{c.coming_soon ? "⏳ בקרוב" : "🔒 עוד לא ברשותך"}</span>
                  </div>
                  <div className="p-4 sm:p-5 flex-1 min-w-0 flex flex-col">
                    <h4 className="font-playfair text-base sm:text-lg font-bold text-foreground mb-1 sm:mb-2">{c.title}</h4>
                    <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">{c.description}</p>
                    {c.coming_soon && !c.sales_url ? (
                      <div className="mt-auto block text-center w-full bg-muted text-muted-foreground py-2 sm:py-2.5 text-sm sm:text-base rounded-full font-semibold cursor-default">בקרוב ⏳</div>
                    ) : (
                      <a href={c.sales_url} target={c.sales_url.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                      className="mt-auto block text-center w-full bg-gradient-primary hover:shadow-glow text-white py-2 sm:py-2.5 text-sm sm:text-base rounded-full font-semibold transition">
                      לרכישה 🛒
                    </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
