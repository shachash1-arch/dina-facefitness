import { Link } from "react-router-dom";

const linkCls = "text-gray-600 hover:text-turquoise transition-colors";

const Footer = () => (
  <footer className="bg-white/90 border-t border-border/50 mt-16" dir="rtl">
    <div className="container mx-auto px-6 py-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="font-playfair text-xl font-bold text-turquoise">Dina Face Fitness</Link>
          <p className="text-gray-600 mt-2 leading-relaxed">אימון פנים טבעי, בלי ניתוחים ובלי מחטים.</p>
          <div className="flex items-center gap-4 mt-4">
            <a href="https://www.instagram.com/dina_facefitness/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"
              className="text-gray-600 hover:text-turquoise transition-colors">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
              </svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=100079111780802" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"
              className="text-gray-600 hover:text-turquoise transition-colors">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden>
                <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
              </svg>
            </a>
          </div>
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
            <li><Link to="/free-lesson" className="text-turquoise font-semibold hover:text-turquoise/80">שיעור ניסיון חינם 🎁</Link></li>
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
            <li><Link to="/terms" className={linkCls}>תקנון ותנאי שימוש</Link></li>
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
