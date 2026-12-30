import Navigation from "@/components/Navigation";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/supabase";
import { useAuthErrorHandler } from "@/lib/useCourseAuth";

interface Row { email: string; name: string; course_id: string; created_at: string; expires_at: string | null; last_login: string | null; phone?: string; }
interface Course { id: string; title: string; }

const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString("he-IL") : "—");

export default function Admin() {
  const onAuthError = useAuthErrorHandler();
  const [rows, setRows] = useState<Row[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [denied, setDenied] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [views, setViews] = useState<{ total: number; last30: number | null; last7: number | null } | null | undefined>(undefined);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", courseIds: [] as string[], months: "12", upgrade: false });
  // returning customers: No Surgery FaceLift → 5 years, other courses → 3 years
  const veteranMonths = (courseId: string) => (/facelift/i.test(courses.find((c) => c.id === courseId)?.title || "") ? "60" : "36");

  const load = async () => {
    try {
      const r = await api<{ customers: Row[]; courses: Course[]; freeLessonViews?: { total: number; last30: number | null; last7: number | null } | null }>("admin-customers");
      setRows(r.customers); setCourses(r.courses); setViews(r.freeLessonViews ?? null);
    } catch (e: any) {
      if (await onAuthError(e)) return;
      if (e?.code === "not_admin") setDenied(true); else setMsg("שגיאה בטעינה: " + (e?.message || ""));
    }
  };
  useEffect(() => { load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const post = async (body: object, okText: string) => {
    setBusy(true); setMsg("");
    try { await api("admin-customers", { method: "POST", body: JSON.stringify(body) }); setMsg("✓ " + okText); await load(); return true; }
    catch (e: any) { if (!(await onAuthError(e))) setMsg("✗ שגיאה: " + (e?.message || e?.code)); return false; }
    finally { setBusy(false); }
  };

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.courseIds.length === 0) { setMsg("✗ יש לסמן לפחות קורס אחד"); return; }
    const payload = {
      action: "add", fullName: form.fullName, email: form.email, phone: form.phone, upgrade: form.upgrade,
      courses: form.courseIds.map((id) => ({ courseId: id, months: form.upgrade ? veteranMonths(id) : form.months })),
    };
    if (await post(payload, `נשלח ${form.upgrade ? "מייל שדרוג" : "מייל"} עם פרטי כניסה ל-${form.email} (${form.courseIds.length === 1 ? "קורס אחד" : form.courseIds.length + " קורסים"})`))
      setForm((f) => ({ ...f, fullName: "", email: "", phone: "", courseIds: [] }));
  };

  const courseTitle = (id: string) => courses.find((c) => c.id === id)?.title || "";

  if (denied) return <div dir="rtl" className="p-10 text-center">אין הרשאה לעמוד זה. <Link to="/dashboard" className="text-turquoise">חזרה</Link></div>;

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-soft">
      <Navigation />
      <div className="bg-white/80 border-b border-border/50 mt-[72px]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="font-playfair text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">ניהול לקוחות</h1>
          <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">→ לאזור האישי</Link>
        </div>
      </div>
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <section className="bg-white rounded-xl shadow p-6">
          <h2 className="font-semibold text-lg mb-3">🎁 צפיות בשיעור הניסיון החינמי</h2>
          {views === undefined ? (
            <p className="text-sm text-gray-500">טוען…</p>
          ) : views === null ? (
            <p className="text-sm text-gray-500">הנתון לא זמין כרגע (צריך להגדיר בשרת את מפתח ה־API של Bunny).</p>
          ) : (
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg border p-3"><div className="text-3xl font-bold text-turquoise">{views.total.toLocaleString("he-IL")}</div><div className="text-sm text-gray-500">סה״כ</div></div>
              <div className="rounded-lg border p-3"><div className="text-3xl font-bold">{views.last30 ?? "—"}</div><div className="text-sm text-gray-500">30 ימים אחרונים</div></div>
              <div className="rounded-lg border p-3"><div className="text-3xl font-bold">{views.last7 ?? "—"}</div><div className="text-sm text-gray-500">7 ימים אחרונים</div></div>
            </div>
          )}
        </section>
        <form onSubmit={add} className="bg-white rounded-xl shadow p-6">
          <h2 className="font-semibold text-lg mb-1">הוספת לקוחה</h2>
          <p className="text-sm text-gray-500 mb-4">נוצר חשבון עם סיסמה אישית, והלקוחה מקבלת מייל אחד עם פרטי הכניסה וכל הקורסים שסימנת. אם הלקוחה כבר קיימת — הקורסים נוספים לחשבון שלה.</p>
          <div className="grid md:grid-cols-4 gap-3">
            <input required placeholder="שם מלא" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="border rounded-lg px-3 py-2" />
            <input required type="email" dir="ltr" placeholder="email@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border rounded-lg px-3 py-2" />
            <input type="tel" dir="ltr" placeholder="טלפון (לאימות שכחתי סיסמה)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border rounded-lg px-3 py-2" />
            <select disabled={form.upgrade} value={form.months} onChange={(e) => setForm({ ...form, months: e.target.value })} className="border rounded-lg px-3 py-2">
              <option value="12">גישה לשנה</option><option value="6">חצי שנה</option><option value="24">שנתיים</option><option value="36">3 שנים</option><option value="60">5 שנים</option><option value="120">ללא הגבלה (10 שנים)</option>
            </select>
          </div>
          <fieldset className="mt-4">
            <legend className="text-sm font-semibold mb-2">לאילו קורסים יש לה גישה? <span className="font-normal text-gray-500">(אפשר לסמן כמה)</span></legend>
            <div className="flex flex-wrap gap-2">
              {courses.map((c) => {
                const on = form.courseIds.includes(c.id);
                return (
                  <label key={c.id} className={`flex items-center gap-2 border rounded-full px-4 py-2 text-sm cursor-pointer select-none transition ${on ? "border-turquoise bg-turquoise/10 font-semibold" : "border-gray-300 hover:border-turquoise"}`}>
                    <input type="checkbox" checked={on} className="w-4 h-4 accent-[hsl(var(--turquoise))]"
                      onChange={() => setForm({ ...form, courseIds: on ? form.courseIds.filter((x) => x !== c.id) : [...form.courseIds, c.id] })} />
                    {c.title}
                    {form.upgrade && on && <span className="text-xs text-gray-500 font-normal">({veteranMonths(c.id) === "60" ? "5 שנים" : "3 שנים"})</span>}
                  </label>
                );
              })}
            </div>
          </fieldset>
          <label className="mt-4 flex items-center gap-2 text-sm cursor-pointer select-none">
            <input type="checkbox" checked={form.upgrade} className="w-4 h-4 accent-[hsl(var(--turquoise))]"
              onChange={(e) => setForm({ ...form, upgrade: e.target.checked })} />
            <span><b>לקוחה ותיקה</b> — שלחי מייל "שדרגנו את חוויית הצפייה" במקום "ברוכה הבאה" (הגישה נקבעת אוטומטית: 5 שנים ל-No Surgery FaceLift, 3 שנים לשאר)</span>
          </label>
          <button disabled={busy || form.courseIds.length === 0} className="mt-4 bg-gradient-primary text-white px-6 py-2 rounded-full font-semibold hover:shadow-glow disabled:opacity-50">{busy ? "שולח..." : "הוספה ושליחת מייל"}</button>
        </form>

        {msg && <div className="bg-white border rounded-lg px-4 py-3">{msg}</div>}

        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr><th className="p-3 text-right">שם</th><th className="p-3 text-right">אימייל</th><th className="p-3 text-right">קורס</th><th className="p-3 text-right">גישה עד</th><th className="p-3 text-right">כניסה אחרונה</th><th className="p-3"></th></tr>
            </thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-gray-500">אין עדיין לקוחות</td></tr>}
              {rows.map((r) => (
                <tr key={r.email + r.course_id} className="border-t">
                  <td className="p-3">{r.name}{r.phone && <div className="text-xs text-gray-500" dir="ltr">{r.phone}</div>}</td>
                  <td className="p-3" dir="ltr">{r.email}</td>
                  <td className="p-3">{courseTitle(r.course_id)}</td>
                  <td className="p-3">{fmt(r.expires_at)}</td>
                  <td className="p-3">{fmt(r.last_login)}</td>
                  <td className="p-3 whitespace-nowrap space-x-reverse space-x-3">
                    <button disabled={busy} className="text-turquoise hover:underline"
                      onClick={() => confirm(`לשלוח ל-${r.email} סיסמה חדשה? הסיסמה הישנה תפסיק לעבוד.`) && post({ action: "reset", email: r.email }, `נשלחה סיסמה חדשה ל-${r.email}`)}>
                      סיסמה חדשה
                    </button>
                    <button disabled={busy} className="text-red-600 hover:underline"
                      onClick={() => confirm(`להסיר את הגישה של ${r.email} לקורס?`) && post({ action: "remove", email: r.email, courseId: r.course_id }, `הגישה של ${r.email} הוסרה`)}>
                      הסרת גישה
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
