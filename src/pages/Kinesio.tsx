import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";

// Kinesio course page – ג3+ design (dark hero, cream sections). Text is a draft for Shachar/Dina to review.
const PAY_URL = "https://pay.grow.link/683108334ac325d569c5949fce026da4-MzA2MzQ5Mw";

const learn = [
  "היכרות עם סוגי הטייפ – איך לבחור, לגזור ולעגל פינות כדי שיחזיק לאורך זמן",
  "הכנת העור לפני ההדבקה והורדה עדינה בלי לגרות את העור",
  "טכניקות הדבקה למצח ובין הגבות",
  "טכניקות לאזור העיניים ו״קמטי הצחוק״",
  "טכניקות לקו הלסת, לסנטר ולצוואר",
  "הדבקה לניקוז לימפטי",
  "כמה זמן להשאיר את הטייפ, באיזו תדירות ואיך לשלב אותו עם אימון הפנים",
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
      <b style={{ display: "block", fontWeight: 800, color: onDark ? "#E9CD94" : "#8A6A35" }}>מתנה לכל רוכשת</b>
      <span style={{ fontWeight: 600 }}>קנזיו טייפ לפנים – כולל משלוח</span>
    </span>
  </div>
);

const Kinesio = () => (
  <div dir="rtl" lang="he" style={{ fontFamily: font, color: "#141214", fontSize: "clamp(17px,1.4vw,19px)", lineHeight: 1.6 }}>
    <SEO title="קורס קנזיו לפנים | Dina Face Fitness" description="ללמוד להדביק קנזיו טייפ על הפנים בעצמך – נכון, בבטחה ובבית. קורס דיגיטלי עם דינה." />
    <Navigation />

    {/* Hero */}
    <section style={{ position: "relative", overflow: "hidden", background: "#1F1C20", backgroundImage: "linear-gradient(135deg, rgba(216,180,122,.10), rgba(31,28,32,0) 60%)", color: "#F4EEE6", padding: "clamp(110px,12vw,140px) 0 clamp(40px,5vw,64px)" }}>
      <div style={{ position: "absolute", top: -80, left: -80, width: 320, height: 320, borderRadius: "50%", background: "rgba(216,180,122,.14)", filter: "blur(60px)" }} />
      <div style={{ ...wrap, position: "relative", maxWidth: 820, textAlign: "center" }}>
        <p style={{ margin: 0, fontFamily: serif, fontWeight: 700, fontSize: "clamp(30px,4.4vw,52px)", lineHeight: 1.1, background: "linear-gradient(135deg,#C9A15E,#F0D9A8 50%,#C9A15E)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
          קורס קנזיו לפנים
        </p>
        <h1 style={{ margin: "14px 0 0", fontFamily: serif, fontWeight: 700, fontSize: "clamp(26px,3.4vw,42px)", lineHeight: 1.2 }}>
          ללמוד להדביק קנזיו טייפ על הפנים בעצמך – נכון, בבטחה ובבית
        </h1>
        <p style={{ margin: "18px auto 0", maxWidth: 640, color: "#D9D1C6" }}>
          קנזיו טייפ הוא סרט אלסטי שמודבק על העור וממשיך לעבוד גם כשאת לא מתאמנת. בקורס הזה אלמד אותך שלב אחר שלב איך לגזור, למתוח ולהדביק אותו נכון – כך שישלים את אימון הפנים שלך.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginTop: 22, fontSize: 15 }}>
          {["בלי מחטים", "עושים בבית", "מתאים למתחילות"].map((c) => (
            <span key={c} style={{ background: "rgba(255,255,255,.05)", border: "1px solid #4A4238", color: "#E6DFD5", borderRadius: 999, padding: "6px 16px" }}>{c}</span>
          ))}
        </div>
        <div style={{ marginTop: 26 }}><Gift onDark /></div>
        <p style={{ margin: "22px 0 0" }}><b style={{ fontFamily: "'Rubik',sans-serif", fontSize: "clamp(40px,5vw,56px)", fontWeight: 900, color: "#E9CD94", lineHeight: 1 }}>279 ₪</b></p>
        <div style={{ marginTop: 18 }}><BuyButton /></div>
      </div>
    </section>

    {/* What is it */}
    <section style={{ background: "#F4EEE6", padding: "clamp(36px,5vw,64px) 0" }}>
      <div style={{ ...wrap, maxWidth: 820 }}>
        <h2 style={h2}>מה זה קנזיו טייפ לפנים?</h2>
        <p style={{ margin: "16px 0 0", color: "#3E3731" }}>
          קנזיו טייפ הוא סרט כותנה אלסטי עם דבק עדין, שפותח במקור בעולם הפיזיותרפיה. כשמדביקים אותו נכון על הפנים הוא יוצר מתיחה עדינה של העור. נשים רבות משתמשות בו כדי לעזור להרפות מתח בשרירי ההבעה, לתמוך בזרימת הלימפה ולהזכיר לפנים להישאר רפויות – למשל בזמן שינה או עבודה מול מחשב.
        </p>
      </div>
    </section>

    {/* What you'll learn */}
    <section style={{ background: "#F4EEE6", padding: "0 0 clamp(36px,5vw,64px)" }}>
      <div style={wrap}>
        <h2 style={h2}>מה תלמדי בקורס</h2>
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
        <h2 style={{ ...h2, color: "#F4EEE6" }}>למה זה עובד טוב יחד עם אימון הפנים</h2>
        <p style={{ margin: "16px 0 0", color: "#E6DFD5" }}>
          באימון את מחזקת ומרפה את השרירים באופן פעיל. הטייפ ממשיך לעבוד גם אחרי האימון – ועוזר לך להיות מודעת להבעות ולמתחים שאת מחזיקה בפנים בלי לשים לב.
        </p>
      </div>
    </section>

    {/* Who it's for */}
    <section style={{ background: "#F4EEE6", padding: "clamp(36px,5vw,64px) 0" }}>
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
        <h2 style={h2}>מוכנה להוסיף לשגרה שלך כלי שעובד גם כשאת לא מתאמנת?</h2>
        <div style={{ marginTop: 22 }}><Gift /></div>
        <p style={{ margin: "20px 0 0" }}><b style={{ fontFamily: "'Rubik',sans-serif", fontSize: "clamp(44px,6vw,64px)", fontWeight: 900, lineHeight: 1 }}>279 ₪</b></p>
        <div style={{ marginTop: 18 }}><BuyButton dark /></div>
      </div>
    </section>
  </div>
);

export default Kinesio;
