import Navigation from "@/components/Navigation";
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { supabase, api, API_BASE } from "@/lib/supabase";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const kicked = new URLSearchParams(location.search).get("reason") === "other_device";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [forgot, setForgot] = useState(false);
  const [fp, setFp] = useState({ fullName: "", phone: "" });
  const [fpState, setFpState] = useState<"" | "sending" | "sent" | "error">("");
  const [fpErr, setFpErr] = useState("");

  const sendReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setFpState("sending");
    try {
      const r = await fetch(`${API_BASE}/forgot-password`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), fullName: fp.fullName.trim(), phone: fp.phone.trim() }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { setFpState("sent"); return; }
      const reasons: Record<string, string> = {
        no_account: "לא נמצא חשבון עם כתובת המייל הזו. בדקי שזו הכתובת שאיתה רכשת את הקורס.",
        mismatch: "השם או הטלפון לא תואמים לפרטים שאיתם נרשמת. בדקי את הפרטים ונסי שוב.",
        too_soon: "כבר נשלחה סיסמה חדשה לפני כמה דקות. בדקי את המייל (גם בספאם), או נסי שוב בעוד 10 דקות.",
        missing: "יש למלא שם מלא, אימייל תקין ומספר טלפון.",
      };
      setFpErr("המייל לא נשלח: " + (reasons[j.reason || j.error] || "אירעה תקלה. נסי שוב בעוד כמה דקות."));
      setFpState("error");
    } catch { setFpErr("המייל לא נשלח: אין חיבור לשרת. בדקי את החיבור לאינטרנט ונסי שוב."); setFpState("error"); }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: password.trim() });
      if (error) throw error;
      await api("claim-session", { method: "POST" }); // this device becomes the active one
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError("אימייל או סיסמה שגויים. נסי שוב.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-soft">
      <Navigation />
      <div className="flex items-center justify-center p-4 pt-28 pb-16 min-h-screen">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-elegant p-8">
        <div className="text-center mb-8">
          <h1 className="font-playfair text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Dina Face Fitness
          </h1>
          <p className="text-gray-600 mt-2">התחברות לאזור האישי</p>
        </div>

        {kicked && (
          <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg text-sm">
            התנתקת מפני שבוצעה כניסה לחשבון שלך ממכשיר אחר. הגישה לקורס אישית ואפשרית ממכשיר אחד בכל פעם. אם לא את נכנסת — מומלץ לשנות סיסמה.<br />
            <span className="font-semibold">שימי לב:</span> שיתוף פרטי הכניסה מנוגד לתנאי השימוש, והפרה חוזרת תוביל לחסימת הגישה לקורס ללא החזר כספי.
          </div>
        )}

        {forgot ? (
          fpState === "sent" ? (
            <div className="text-center space-y-4">
              <div className="text-5xl">📬</div>
              <p className="text-gray-700 leading-relaxed">נשלחה סיסמה חדשה למייל <b dir="ltr">{email}</b>. המייל מגיע בדרך כלל תוך דקה. כדאי לבדוק גם בספאם.</p>
              <button onClick={() => { setForgot(false); setFpState(""); }} className="text-turquoise font-medium">→ חזרה להתחברות</button>
            </div>
          ) : (
          <form onSubmit={sendReset} className="space-y-5">
            <div className="text-center">
              <h2 className="font-semibold text-lg text-gray-900">שכחת סיסמה?</h2>
              <p className="text-sm text-gray-600 mt-1">מלאי את הפרטים כפי שנרשמת, ואם הם תואמים נשלח סיסמה חדשה למייל שלך</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">שם מלא</label>
              <input required value={fp.fullName} onChange={(e) => setFp({ ...fp, fullName: e.target.value })} autoComplete="name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-turquoise focus:border-transparent outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">אימייל</label>
              <input required type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-turquoise focus:border-transparent outline-none transition" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">טלפון</label>
              <input required type="tel" dir="ltr" value={fp.phone} onChange={(e) => setFp({ ...fp, phone: e.target.value })} autoComplete="tel" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-turquoise focus:border-transparent outline-none transition" placeholder="050-0000000" />
            </div>
            {fpState === "error" && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{fpErr}</div>}
            <button type="submit" disabled={fpState === "sending"} className="w-full bg-gradient-primary hover:shadow-glow text-white py-3 rounded-full font-semibold transition disabled:opacity-50">
              {fpState === "sending" ? "שולחת..." : "שליחת סיסמה חדשה"}
            </button>
            <button type="button" onClick={() => setForgot(false)} className="w-full text-sm text-gray-600 hover:text-foreground">→ חזרה להתחברות</button>
          </form>
          )
        ) : (
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">אימייל</label>
            <input id="email" type="email" dir="ltr" autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)} required disabled={loading}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-turquoise focus:border-transparent outline-none transition"
              placeholder="your@email.com" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">סיסמה</label>
            <input id="password" type="password" dir="ltr" autoComplete="current-password" value={password}
              onChange={(e) => setPassword(e.target.value)} required disabled={loading}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-turquoise focus:border-transparent outline-none transition"
              placeholder="••••••••" />
          </div>
          {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>}
          <button type="submit" disabled={loading}
            className="w-full bg-gradient-primary hover:shadow-glow text-white py-3 rounded-full font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? "מתחברת..." : "התחברות"}
          </button>
          <button type="button" onClick={() => { setForgot(true); setError(""); }} className="w-full text-sm text-turquoise hover:text-turquoise/80 font-medium">שכחתי סיסמה</button>
        </form>
        )}

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>את פרטי הכניסה קיבלת במייל לאחר הרכישה</p>
          <p className="mt-2">עוד לא רכשת? <Link to="/free-lesson" className="text-turquoise hover:text-turquoise/80 font-medium">צפי בשיעור ניסיון חינם 🎁</Link></p>
          <p className="mt-2">
            יש בעיה בכניסה?{" "}
            <a href={"mailto:dinafacefitness@gmail.com?subject=" + encodeURIComponent("בעיה בכניסה לאזור האישי") + "&body=" + encodeURIComponent(`שלום דינה,\nיש לי בעיה בכניסה לאזור האישי באתר.\n\nהמייל שאיתו נרשמתי: ${email}\n\nתודה!`)}
              className="text-turquoise hover:text-turquoise/80 font-medium">כתבי לנו</a>
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}
