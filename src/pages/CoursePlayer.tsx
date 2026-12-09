import Navigation from "@/components/Navigation";
import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase, api, ApiError } from "@/lib/supabase";
import { useAuthErrorHandler } from "@/lib/useCourseAuth";

const SPOTS = [
  { top: "8%", left: "6%" }, { top: "8%", left: "58%" }, { top: "45%", left: "30%" },
  { top: "78%", left: "8%" }, { top: "78%", left: "55%" }, { top: "30%", left: "62%" },
];

export default function CoursePlayer() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const onAuthError = useAuthErrorHandler();
  const frameRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<"" | "no_access" | "expired" | "coming_soon" | "error">("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [email, setEmail] = useState("");
  const [spot, setSpot] = useState(0);
  const [lessons, setLessons] = useState<{ id: string; title: string }[]>([]);
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [switching, setSwitching] = useState(false);

  const loadVideo = async (wanted?: string) => {
    const q = `courseId=${encodeURIComponent(courseId || "")}${wanted ? `&lessonId=${encodeURIComponent(wanted)}` : ""}`;
    const r = await api<{ title: string; description: string; videoUrl: string; lessons: { id: string; title: string }[]; lessonId: string | null }>(`get-video-url?${q}`);
    setTitle(r.title); setDescription(r.description); setVideoUrl(r.videoUrl);
    setLessons(r.lessons || []); setLessonId(r.lessonId);
  };

  const pickLesson = async (id: string) => {
    if (id === lessonId) return;
    setSwitching(true);
    try { await loadVideo(id); window.scrollTo({ top: 0, behavior: "smooth" }); }
    catch (e) { await onAuthError(e); }
    finally { setSwitching(false); }
  };

  useEffect(() => {
    (async () => {
      try {
        const { data } = await supabase.auth.getUser();
        setEmail(data.user?.email || "");
        await loadVideo();
      } catch (e) {
        if (await onAuthError(e)) return;
        setProblem(e instanceof ApiError && (e.code === "no_access" || e.code === "expired" || e.code === "coming_soon") ? e.code : "error");
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  // While watching: every minute make sure no other device has taken over the account.
  useEffect(() => {
    if (!videoUrl) return;
    const t = setInterval(async () => {
      try {
        const r = await api<{ active: boolean }>("session-check");
        if (!r.active) { setVideoUrl(""); await onAuthError(new ApiError(409, "other_device")); }
      } catch (e) { await onAuthError(e); }
    }, 60_000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoUrl]);

  // Move the personal watermark around so it can't be cropped out.
  useEffect(() => {
    const t = setInterval(() => setSpot((s) => (s + 1) % SPOTS.length), 20_000);
    return () => clearInterval(t);
  }, []);

  const toggleFullscreen = () => {
    const el = frameRef.current as any;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-soft flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-turquoise border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (problem) {
    const text = {
      no_access: ["אין לך גישה לקורס זה", "כדי לצפות בקורס צריך לרכוש אותו."],
      coming_soon: ["הקורס יעלה בקרוב ⏳", "הקורס כבר רשום על שמך. נעדכן אותך במייל ברגע שהשיעורים יהיו זמינים."],
      expired: ["תקופת הגישה לקורס הסתיימה", "לחידוש הגישה כתבי לנו: dinafacefitness@gmail.com"],
      error: ["משהו השתבש", "נסי לרענן את הדף. אם זה חוזר, כתבי לנו: dinafacefitness@gmail.com"],
    }[problem];
    return (
      <div dir="rtl" className="min-h-screen bg-gradient-soft flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-elegant p-8 text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="font-playfair text-2xl font-bold text-foreground mb-4">{text[0]}</h2>
          <p className="text-gray-600 mb-6">{text[1]}</p>
          <button onClick={() => navigate("/dashboard")} className="bg-gradient-primary hover:shadow-glow text-white px-6 py-3 rounded-full font-semibold">
            חזרה לקורסים שלי
          </button>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-soft" onContextMenu={(e) => e.preventDefault()}>
      <Navigation />
      <div className="bg-white/80 border-b border-border/50 mt-[72px]">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center gap-4">
          <h1 className="font-playfair text-lg font-semibold bg-gradient-primary bg-clip-text text-transparent">{title}</h1>
          <button onClick={() => navigate("/dashboard")} className="text-muted-foreground hover:text-foreground text-sm font-medium font-inter">→ חזרה לקורסים שלי</button>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-3xl shadow-elegant overflow-hidden">
          <div ref={frameRef} className="relative bg-black select-none" style={{ paddingTop: "56.25%" }}>
            {videoUrl && (
              <iframe src={videoUrl} title={title} loading="lazy"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;" />
            )}
            {/* personal watermark — stays visible in our fullscreen mode */}
            <div aria-hidden className="pointer-events-none absolute text-white/35 text-xs sm:text-sm font-semibold transition-all duration-[2000ms]"
              style={{ ...SPOTS[spot], textShadow: "0 0 3px rgba(0,0,0,.6)" }} dir="ltr">
              {email}
            </div>
            <button onClick={toggleFullscreen} aria-label="מסך מלא"
              className="absolute top-2 left-2 bg-black/50 hover:bg-black/70 text-white rounded-md px-2 py-1 text-xs">⛶ מסך מלא</button>
          </div>
          <div className="p-8">
            <h2 className="font-playfair text-2xl font-bold text-foreground mb-4">
              {title}{lessons.length > 1 && lessonId ? ` · ${lessons.find((l) => l.id === lessonId)?.title || ""}` : ""}
            </h2>
            <p className="text-gray-600 leading-relaxed">{description}</p>
          </div>
        </div>

        {lessons.length > 1 && (
          <div className="mt-8 bg-white rounded-3xl shadow-elegant p-6">
            <h3 className="font-playfair text-xl font-bold text-foreground mb-4">שיעורי הקורס</h3>
            <ol className="grid sm:grid-cols-2 gap-3">
              {lessons.map((l, i) => {
                const active = l.id === lessonId;
                return (
                  <li key={l.id}>
                    <button disabled={switching} onClick={() => pickLesson(l.id)}
                      className={`w-full text-right flex items-center gap-3 px-4 py-3 rounded-2xl border transition ${active ? "bg-gradient-primary text-white border-transparent shadow-glow" : "bg-white border-border hover:border-turquoise"}`}>
                      <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-sm font-bold ${active ? "bg-white/25" : "bg-turquoise-light text-foreground"}`}>
                        {active ? "▶" : i + 1}
                      </span>
                      <span className="font-medium">{l.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        <div className="mt-8 bg-soft-pink/40 border border-soft-pink-darker rounded-xl p-6">
          <h3 className="font-semibold text-foreground mb-2">💡 טיפים לצפייה:</h3>
          <ul className="text-foreground/80 text-sm space-y-2">
            <li>• למסך מלא לחצי על "⛶ מסך מלא" בפינת הסרטון</li>
            <li>• אפשר לעצור ולהמשיך בכל שלב</li>
            <li>• הגישה לקורס אישית ומיועדת לך בלבד, וניתן לצפות בו ממכשיר אחד בכל פעם. כניסה ממכשיר נוסף תנתק את המכשיר הקודם.</li>
            <li className="font-medium">• שיתוף פרטי הכניסה עם אחרים מנוגד לתנאי השימוש. במקרה של הפרה חוזרת, הגישה לקורס תיחסם לצמיתות ללא החזר כספי.</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
