import Navigation from "@/components/Navigation";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase, api } from "@/lib/supabase";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const kicked = new URLSearchParams(location.search).get("reason") === "other_device";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>את פרטי הכניסה קיבלת במייל לאחר הרכישה</p>
          <p className="mt-2">
            שכחת סיסמה או יש בעיה?{" "}
            <a href={"mailto:dinafacefitness@gmail.com?subject=" + encodeURIComponent("שכחתי סיסמה לאזור האישי") + "&body=" + encodeURIComponent(`שלום דינה,\nשכחתי את הסיסמה לאזור האישי באתר. אשמח לקבל סיסמה חדשה.\n\nהמייל שאיתו נרשמתי: ${email}\n\nתודה!`)}
              className="text-turquoise hover:text-turquoise/80 font-medium">כתבי לנו</a>
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}
