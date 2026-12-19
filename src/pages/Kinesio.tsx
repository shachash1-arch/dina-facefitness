import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";

// Kinesio course page – ג3+ design (dark hero, cream sections). Text is a draft for Shachar/Dina to review.
const PAY_URL = "https://pay.grow.link/683108334ac325d569c5949fce026da4-MzA2MzQ5Mw";

const learn = [
  "איך להשתמש בטייפ – ואיך להדביק ולהסיר אותו נכון",
  "איך לעבוד על אזור בין הגבות",
  "איך להדביק באזור המצח",
  "איך לעבוד על קמטי החיוך",
  "איך להדביק באזור עצמות הלחיים",
  "איך לעבוד על לחיי בולדוג",
  "איך לשלב בין ההדבקות השונות וליצור הדבקה משולבת ללילה",
];
const included = [
  { t: "קורס דיגיטלי", d: "הדרכה מפורטת, שלב אחר שלב." },
  { t: "גליל טייפ שלם – 5 מטר", d: "מספיק לכמה חודשים, בהתאם לשימוש." },
  { t: "משלוח עד הבית", d: "הגליל מגיע אלייך – בלי לחפש ובלי להזמין בנפרד." },
];
const fits = [
  "את רוצה להוסיף כלי טבעי ופשוט לשגרת הטיפוח שלך.",
  "את כבר מתאמנת, או רוצה להתחיל, ומחפשת דרך להעמיק את העבודה.",
  "חשוב לך ללמוד לעשות את זה נכון – ולא רק לנחש לפי סרטונים ברשתות.",
];
const waits = [
  "עור רגיש מאוד או אלרגיה לדבקים – מומלץ לבדוק קודם על אזור קטן.",
  "פצעים פתוחים, דלקת או גירוי באזור.",
  "מצב עור פעיל כמו רוזציאה או אקזמה – כדאי להתייעץ עם רופא עור.",
  "מחלה או טיפול רפואי פעיל – יש להתייעץ עם הרופא המטפל.",
];

const font = "'Inter','Heebo',sans-serif";
const serif = "'Playfair Display','Frank Ruhl Libre',serif";
const wrap = { maxWidth: 1100, margin: "0 auto", paddingInline: "clamp(16px,5vw,48px)" } as const;
const h2 = { fontFamily: serif, fontWeight: 900, fontSize: "clamp(28px,4vw,46px)", lineHeight: 1.1, margin: 0 } as const;

const BuyButton = ({ dark = false }: { dark?: boolean }) => (
  <a
    href={PAY_URL}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 58, padding: "0 36px",
      borderRadius: 999, fontWeight: 700, fontSize: 19, textDecoration: "none",
      background: dark ? "#141214" : "linear-gradient(135deg,#C9A15E,#E9CD94 55%,#A8834A)",
      color: dark ? "#D8B47A" : "#141214", boxShadow: dark ? "none" : "0 10px 30px -10px rgba(168,131,74,.55)",
    }}
  >
    אני רוצה להצטרף לקורס
  </a>
);

const Gift = ({ onDark = false }: { onDark?: boolean }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, textAlign: "right", padding: "14px 22px", borderRadius: 16, background: onDark ? "rgba(216,180,122,.14)" : "#FFFFFF", border: onDark ? "1px solid #8A6A35" : "2px solid #9C7A3F", color: onDark ? "#F4EEE6" : "#141214", boxShadow: onDark ? "none" : "0 8px 22px rgba(20,18,20,.08)" }}>
    <span aria-hidden style={{ fontSize: 30, lineHeight: 1 }}>🎁</span>
    <span>
      <b style={{ display: "block", fontWeight: 800, color: onDark ? "#E9CD94" : "#8A6A35" }}>כלול במחיר</b>
      <span style={{ fontWeight: 600 }}>גליל טייפ 5 מטר + משלוח עד הבית</span>
    </span>
  </div>
);

const Kinesio = () => (
  <div dir="rtl" lang="he" style={{ fontFamily: font, color: "#141214", fontSize: "clamp(17px,1.4vw,19px)", lineHeight: 1.6 }}>
    <SEO title="קורס קנזיו לפנים | Dina Face Fitness" description="טייפ לפנים הוא הרבה מעבר למדבקה שמניחים על העור. קורס דיגיטלי עם דינה." />
    <Navigation />

    {/* Hero */}
    <section style={{ position: "relative", overflow: "hidden", background: "#1F1C20", backgroundImage: "linear-gradient(135deg, rgba(216,180,122,.10), rgba(31,28,32,0) 60%)", color: "#F4EEE6", padding: "clamp(110px,12vw,140px) 0 clamp(40px,5vw,64px)" }}>
      <div style={{ position: "absolute", top: -80, left: -80, width: 320, height: 320, borderRadius: "50%", background: "rgba(216,180,122,.14)", filter: "blur(60px)" }} />
      <div style={{ ...wrap, position: "relative", maxWidth: 820, textAlign: "center" }}>
        <p style={{ margin: 0, fontFamily: serif, fontWeight: 700, fontSize: "clamp(30px,4.4vw,52px)", lineHeight: 1.1, background: "linear-gradient(135deg,#C9A15E,#F0D9A8 50%,#C9A15E)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
          קורס קנזיו לפנים
        </p>
        <h1 style={{ margin: "14px 0 0", fontFamily: serif, fontWeight: 700, fontSize: "clamp(26px,3.4vw,42px)", lineHeight: 1.2 }}>
          טייפ לפנים הוא הרבה מעבר למדבקה שמניחים על העור
        </h1>
        <p style={{ margin: "18px auto 0", maxWidth: 640, color: "#D9D1C6" }}>
          קנזיו טייפ הוא סרט אלסטי שמודבק על העור ומסייע להפחתת קמטים. בקורס הזה אלמד אותך שלב אחר שלב איך לגזור, למתוח ולהדביק אותו נכון – ולהפיק ממנו את המיטב.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 22, fontSize: 15 }}>
          {["בלי מחטים", "עושים בבית", "מתאים למתחילות"].map((c) => (
            <span key={c} style={{ background: "rgba(255,255,255,.05)", border: "1px solid #4A4238", color: "#E6DFD5", borderRadius: 999, padding: "6px 16px" }}>{c}</span>
          ))}
        </div>
        <div style={{ marginTop: 26 }}><Gift onDark /></div>
        <p style={{ margin: "22px 0 0" }}><b style={{ fontFamily: "'Rubik',sans-serif", fontSize: "clamp(40px,5vw,56px)", fontWeight: 900, color: "#E9CD94", lineHeight: 1 }}>279 ₪</b> <span style={{ color: "#D9D1C6", fontSize: 16 }}>בלבד</span></p>
        <div style={{ marginTop: 18 }}><BuyButton /></div>
      </div>
    </section>

    {/* Why a course */}
    <section style={{ background: "#F4EEE6", padding: "clamp(36px,5vw,64px) 0" }}>
      <div style={{ ...wrap, maxWidth: 820 }}>
        <h2 style={h2}>חשוב לי שתדעי</h2>
        <p style={{ margin: "16px 0 0", color: "#3E3731" }}>
          כדי להשתמש בטייפ בצורה נכונה, חשוב לדעת איך להדביק כל אזור, באיזה כיוון, כמה מתח להפעיל – והאם בכלל צריך מתח.
        </p>
        <p style={{ margin: "12px 0 0", fontWeight: 700 }}>
          בדיוק בשביל זה יצרתי קורס דיגיטלי שילמד אותך שלב אחר שלב איך לעבוד עם הטייפ בצורה נכונה.
        </p>
      </div>
    </section>

    {/* What you'll learn */}
    <section style={{ background: "#F4EEE6", padding: "0 0 clamp(36px,5vw,64px)" }}>
      <div style={wrap}>
        <h2 style={h2}>מה תלמדי בקורס?</h2>
        <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "grid", gap: "14px 16px", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))" }}>
          {learn.map((t, i) => (
            <li key={t} style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: "18px 20px", border: "1px solid rgba(156,122,63,0.55)", borderRadius: 14, background: "#FFFFFF", boxShadow: "0 6px 18px rgba(20,18,20,.07)" }}>
              <b style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: "50%", background: "#9C7A3F", color: "#FFFFFF", fontWeight: 800, fontSize: 17, flex: "none" }}>{i + 1}</b>
              <span style={{ fontWeight: 600, paddingTop: 6 }}>{t}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* Why with face training */}
    <section style={{ background: "#1F1C20", color: "#F4EEE6", padding: "clamp(36px,5vw,64px) 0" }}>
      <div style={{ ...wrap, maxWidth: 820 }}>
        <h2 style={{ ...h2, color: "#F4EEE6" }}>הדבקה משולבת ללילה 🌙</h2>
        <p style={{ margin: "16px 0 0", color: "#E6DFD5" }}>
          כך תוכלי להדביק לפני השינה, ובזמן שאת ישנה הטייפ יישאר על העור ויסייע בתמיכה בהרגלי הרפיית השרירים ובמניעת קיפולים חוזרים של העור.
        </p>
      </div>
    </section>

    {/* What's included */}
    <section style={{ background: "#F4EEE6", padding: "clamp(36px,5vw,64px) 0" }}>
      <div style={wrap}>
        <h2 style={h2}>ומה כלול במחיר?</h2>
        <div style={{ display: "grid", gap: 16, marginTop: 24, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))" }}>
          {included.map((x) => (
            <div key={x.t} style={{ background: "#FFFFFF", border: "1px solid rgba(156,122,63,0.55)", borderRadius: 14, padding: "22px 22px", boxShadow: "0 6px 18px rgba(20,18,20,.07)" }}>
              <span aria-hidden style={{ fontSize: 26 }}>🤍</span>
              <h3 style={{ margin: "8px 0 4px", fontSize: 21, fontWeight: 800, color: "#8A6A35" }}>{x.t}</h3>
              <p style={{ margin: 0, color: "#3E3731" }}>{x.d}</p>
            </div>
          ))}
        </div>
        <p style={{ margin: "22px 0 0", fontSize: "clamp(19px,1.8vw,23px)", fontWeight: 700 }}>
          המחיר המיוחד: <span style={{ color: "#8A6A35", fontWeight: 900 }}>279 ₪ בלבד</span>, כולל הקורס, גליל הטייפ והמשלוח!
        </p>
      </div>
    </section>

    {/* Who it's for */}
    <section style={{ background: "#F4EEE6", padding: "0 0 clamp(36px,5vw,64px)" }}>
      <div style={wrap}>
        <h2 style={h2}>למי הקורס מתאים – ומתי כדאי להתייעץ?</h2>
        <div style={{ display: "grid", gap: 18, marginTop: 26, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))" }}>
          <div style={{ background: "#FFFFFF", border: "1px solid rgba(156,122,63,0.55)", borderRadius: 14, padding: "clamp(20px,3vw,30px)" }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 21, fontWeight: 700, color: "#8A6A35" }}>הקורס מתאים לך אם:</h3>
            <ul style={{ margin: 0, paddingInlineStart: 20, display: "grid", gap: 6, listStyle: "disc" }}>{fits.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid rgba(156,122,63,0.55)", borderRadius: 14, padding: "clamp(20px,3vw,30px)" }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 21, fontWeight: 700, color: "#8A6A35" }}>מתי כדאי להתייעץ לפני שמתחילים:</h3>
            <ul style={{ margin: 0, paddingInlineStart: 20, display: "grid", gap: 6, listStyle: "disc", color: "#3E3731" }}>{waits.map((w) => <li key={w}>{w}</li>)}</ul>
          </div>
        </div>
        <p style={{ margin: "16px 0 0", fontSize: 15, color: "#5E564E" }}>הקורס הוא תוכנית טיפוח ואינו תחליף לייעוץ או לטיפול רפואי.</p>
      </div>
    </section>

    {/* Final CTA */}
    <section style={{ background: "#D8B47A", padding: "clamp(36px,5vw,60px) 0", textAlign: "center" }}>
      <div style={{ ...wrap, maxWidth: 760 }}>
        <h2 style={h2}>המטרה שלי היא שתדעי לא רק להדביק</h2>
        <p style={{ margin: "12px auto 0", maxWidth: 620, fontWeight: 600 }}>אלא להבין איך לעשות את זה נכון – ולהפיק את המיטב מהטייפ.</p>
        <div style={{ marginTop: 22 }}><Gift /></div>
        <p style={{ margin: "20px 0 0" }}><b style={{ fontFamily: "'Rubik',sans-serif", fontSize: "clamp(44px,6vw,64px)", fontWeight: 900, lineHeight: 1 }}>279 ₪</b></p>
        <div style={{ marginTop: 18 }}><BuyButton dark /></div>
      </div>
    </section>
  </div>
);

export default Kinesio;
