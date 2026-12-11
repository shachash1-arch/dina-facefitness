import { Link } from "react-router-dom";

const TERMS = "https://dinafacefitness.com/terms.html";
const linkCls = "text-gray-600 hover:text-turquoise transition-colors";

const Footer = () => (
  <footer className="bg-white/90 border-t border-border/50 mt-16" dir="rtl">
    <div className="container mx-auto px-6 py-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="font-playfair text-xl font-bold text-turquoise">Dina Face Fitness</Link>
          <p className="text-gray-600 mt-2 leading-relaxed">יוגה פנים ואימון פנים טבעי, בלי ניתוחים ובלי מחטים.</p>
          <a href="https://www.instagram.com/dina_facefitness/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
            className="inline-flex items-center gap-2 mt-4 text-gray-600 hover:text-turquoise transition-colors">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
            </svg>
            <span dir="ltr">@dina_facefitness</span>
          </a>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">האתר</h4>
          <ul className="space-y-2">
            <li><Link to="/" className={linkCls}>בית</Link></li>
            <li><Link to="/bonus" className={linkCls}>בונוס מיוחד</Link></li>
            <li><Link to="/bonuses" className={linkCls}>בונוסים נוספים</Link></li>
            <li><Link to="/faq" className={linkCls}>שאלות ותשובות</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">קורסים</h4>
          <ul className="space-y-2">
            <li><Link to="/" className={linkCls}>No Surgery FaceLift</Link></li>
            <li><Link to="/bokal-massage" className={linkCls}>עיסוי בוקאלי</Link></li>
            <li><a href="https://pay.grow.link/683108334ac325d569c5949fce026da4-MzA2MzQ5Mw" target="_blank" rel="noopener noreferrer" className={linkCls}>קורס קנזיו טייפ</a></li>
            <li><a href="https://pay.grow.link/03bd5d33e3cd3189e61e734b8db6f966-MjgzODg0Mw" target="_blank" rel="noopener noreferrer" className={linkCls}>קורס כוסות רוח <span className="text-xs">(בקרוב)</span></a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">מידע ותמיכה</h4>
          <ul className="space-y-2">
            <li><Link to="/dashboard" className={linkCls}>האזור האישי</Link></li>
            <li><a href={TERMS} target="_blank" rel="noopener noreferrer" className={linkCls}>תקנון ותנאי שימוש</a></li>
            <li><a href="mailto:dinafacefitness@gmail.com" className={linkCls}>צרי קשר</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50 mt-8 pt-6 text-xs text-gray-500 flex flex-col md:flex-row gap-2 justify-between">
        <span>© {new Date().getFullYear()} דינה פייס פיטנס. כל הזכויות שמורות.</span>
        <span>התכנים באתר ובקורסים מוגנים בזכויות יוצרים. אין להעתיק, להקליט או להפיץ.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
