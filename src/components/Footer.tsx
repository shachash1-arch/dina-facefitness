import { Link, useLocation } from "react-router-dom";

// Site footer – "ג3+" design: cream background, gold top line, Playfair logo.
const linkStyle = { color: "inherit", textDecoration: "none" } as const;
const head = { margin: "0 0 8px", fontWeight: 700, color: "#141214" } as const;
const col = { margin: 0, lineHeight: 1.75 } as const;

const Footer = () => {
  const { pathname } = useLocation();
  return (
    <footer
      dir="rtl"
      className={`ffoot ${pathname === "/" ? "" : "mt-16"}`}
      style={{ background: "#F4EEE6", color: "#3A332C", borderTop: "3px solid #C9A15E", padding: "26px 0 14px", fontSize: 14, fontFamily: "'Inter','Heebo',sans-serif" }}
    >
      <style>{`.ffoot a:hover{color:#8A6A35 !important}`}</style>
      <div style={{ maxWidth: 1200, margin: "0 auto", paddingInline: "clamp(16px,5vw,48px)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 170px), 1fr))", gap: "18px 28px" }}>
          <div>
            <Link to="/" dir="ltr" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 22, whiteSpace: "nowrap", color: "#141214", textDecoration: "none" }}>
              Dina <span style={{ color: "#9A7434" }}>Face Fitness</span>
            </Link>
            <p style={{ margin: "6px 0 10px", color: "#5E564E" }}>אימון פנים טבעי, בלי ניתוחים ובלי מחטים.</p>
            <div style={{ display: "flex", gap: 14 }}>
              <a href="https://www.instagram.com/dina_facefitness/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" style={{ color: "#8A6A35", display: "inline-flex" }}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
                </svg>
              </a>
              <a href="https://www.facebook.com/profile.php?id=100079111780802" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" style={{ color: "#8A6A35", display: "inline-flex" }}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <p style={head}>האתר</p>
            <p style={col}>
              <Link to="/" style={linkStyle}>בית</Link><br />
              <Link to="/bonus" style={linkStyle}>בונוס מיוחד</Link><br />
              <Link to="/bonuses" style={linkStyle}>בונוסים נוספים</Link><br />
              <Link to="/faq" style={linkStyle}>שאלות ותשובות</Link>
            </p>
          </div>
          <div>
            <p style={head}>קורסים</p>
            <p style={col}>
              <Link to="/free-lesson" style={{ color: "#8A6A35", fontWeight: 700, textDecoration: "none" }}>שיעור ניסיון חינם 🎁</Link><br />
              <Link to="/" dir="ltr" style={linkStyle}>No Surgery FaceLift</Link><br />
              <Link to="/bokal-massage" style={linkStyle}>עיסוי בוקאלי</Link><br />
              <a href="https://pay.grow.link/683108334ac325d569c5949fce026da4-MzA2MzQ5Mw" target="_blank" rel="noopener noreferrer" style={linkStyle}>קורס קנזיו טייפ</a><br />
              <a href="https://pay.grow.link/03bd5d33e3cd3189e61e734b8db6f966-MjgzODg0Mw" target="_blank" rel="noopener noreferrer" style={linkStyle}>קורס כוסות רוח <span style={{ fontSize: 12, color: "#7A7066" }}>(בקרוב)</span></a>
            </p>
          </div>
          <div>
            <p style={head}>מידע ותמיכה</p>
            <p style={col}>
              <Link to="/dashboard" style={linkStyle}>האזור האישי</Link><br />
              <Link to="/terms" style={linkStyle}>תקנון ותנאי שימוש</Link><br />
              <a href="mailto:dinafacefitness@gmail.com" style={linkStyle}>צרי קשר</a>
            </p>
          </div>
        </div>
        <div style={{ borderTop: "1px solid #D9CFC2", marginTop: 20, paddingTop: 12, display: "flex", flexWrap: "wrap", gap: "6px 20px", justifyContent: "space-between", fontSize: 12, color: "#6E655B" }}>
          <span>© {new Date().getFullYear()} דינה פייס פיטנס. כל הזכויות שמורות.</span>
          <span>התכנים באתר ובקורסים מוגנים בזכויות יוצרים. אין להעתיק, להקליט או להפיץ.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
