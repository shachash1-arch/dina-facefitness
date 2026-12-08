import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase, api } from "@/lib/supabase";
import { useAuthErrorHandler } from "@/lib/useCourseAuth";

interface Course { id: string; title: string; description: string; expires_at: string | null; expired: boolean; }

const fmt = (d: string) => new Date(d).toLocaleDateString("he-IL");

export default function Dashboard() {
  const navigate = useNavigate();
  const onAuthError = useAuthErrorHandler();
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loadError, setLoadError] = useState("");
  const [pwOpen, setPwOpen] = useState(false);
  const [pw, setPw] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const r = await api<{ name: string; courses: Course[]; isAdmin: boolean }>("my-courses");
        setName(r.name); setCourses(r.courses); setIsAdmin(r.isAdmin);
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
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">טוען...</p>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center gap-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Dina Face Fitness</h1>
          <div className="flex items-center gap-5 text-sm font-medium">
            {isAdmin && <Link to="/admin" className="text-purple-700 hover:text-purple-900">ניהול לקוחות</Link>}
            <button onClick={() => setPwOpen(!pwOpen)} className="text-gray-600 hover:text-gray-800">שינוי סיסמה</button>
            <button onClick={handleLogout} className="text-gray-600 hover:text-gray-800">התנתקות</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {pwOpen && (
          <form onSubmit={changePassword} className="mb-10 bg-white rounded-2xl shadow p-6 max-w-md">
            <h3 className="font-semibold text-gray-900 mb-3">סיסמה חדשה</h3>
            <input type="password" dir="ltr" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 mb-3" placeholder="לפחות 8 תווים" />
            <button className="bg-purple-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-purple-700">שמירה</button>
            {pwMsg && <p className="mt-3 text-sm text-gray-700">{pwMsg}</p>}
          </form>
        )}

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">שלום{name ? `, ${name}` : ""} 👋</h2>
          <p className="text-gray-600">ברוכה הבאה לאזור האישי שלך</p>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-4">הקורסים שלי</h3>
        {loadError && <p className="text-red-700 mb-4">{loadError}</p>}

        {courses.length === 0 && !loadError ? (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">📚</div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2">אין לך קורסים עדיין</h4>
            <p className="text-gray-600 mb-6">לאחר רכישת קורס, הוא יופיע כאן</p>
            <Link to="/" className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold">לפרטים על הקורס</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => (
              <div key={c.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 h-40 flex items-center justify-center text-white text-6xl">🎬</div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">{c.title}</h4>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">{c.description}</p>
                  {c.expires_at && (
                    <p className={`text-xs mb-4 ${c.expired ? "text-red-600" : "text-gray-500"}`}>
                      {c.expired ? `הגישה הסתיימה ב-${fmt(c.expires_at)}` : `גישה עד ${fmt(c.expires_at)}`}
                    </p>
                  )}
                  <button disabled={c.expired} onClick={() => navigate(`/course/${c.id}`)}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold disabled:opacity-40">
                    צפייה בקורס ▶
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
