import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  // Logged-in customers always have a way back to their course
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setLoggedIn(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setLoggedIn(!!session));
    return () => sub.subscription.unsubscribe();
  }, []);
  const accountLabel = loggedIn ? "👤 האזור האישי" : "כניסה ללקוחות";
  const accountTo = loggedIn ? "/dashboard" : "/login";

  const openPaymentPage = () => {
    window.open(
      "https://pay.grow.link/f6f456002c02374a1359e1962bbbbeca-MjA1NjI4OQ",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <nav className="nav-dark fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border/50" dir="rtl">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" dir="ltr" style={{ color: "#F4EEE6" }} className="font-playfair text-2xl font-bold transition-colors whitespace-nowrap shrink-0">
            Dina <span style={{ color: "#D8B47A" }}>Face Fitness</span>
          </Link>

          <div className="hidden xl:flex items-center gap-5 2xl:gap-8 whitespace-nowrap">
            <Link to="/" className="font-inter text-foreground hover:text-turquoise transition-colors">
              בית
            </Link>
            <Link to="/free-lesson" className="font-inter text-turquoise font-semibold hover:text-turquoise/80 transition-colors">
              שיעור ניסיון חינם 🎁
            </Link>
            {/* ✅ תוקן: מ- "//bokal-massage" ל- "/bokal-massage" */}
            <Link to="/bokal-massage" className="font-inter text-foreground hover:text-turquoise transition-colors">
              קורס עיסוי בוקאלי
            </Link>
            <Link to="/kinesio" className="font-inter text-foreground hover:text-turquoise transition-colors">
              קורס קנזיו
            </Link>
            <Link to="/faq" className="font-inter text-foreground hover:text-turquoise transition-colors">
              שאלות ותשובות
            </Link>
            <Link to="/terms" className="font-inter text-foreground hover:text-turquoise transition-colors">
                תקנון ותנאי שימוש
              </Link>
            <Link to={accountTo} className={`font-inter transition-colors ${loggedIn ? "text-turquoise font-semibold hover:text-turquoise/80" : "text-foreground hover:text-turquoise"}`}>
              {accountLabel}
            </Link>
          </div>

          <button 
            className="xl:hidden p-2" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span 
                className={`bg-foreground block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                  isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'
                }`}
              />
              <span 
                className={`bg-foreground block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span 
                className={`bg-foreground block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                  isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'
                }`}
              />
            </div>
          </button>

          <Button 
            className="hidden xl:block shrink-0 bg-gradient-primary hover:shadow-glow transition-all duration-300 font-inter" 
            onClick={openPaymentPage}
            dir="rtl"
          >
            התחילי עכשיו
          </Button>
        </div>

        {isMenuOpen && (
          <div className="xl:hidden mt-4 py-4 border-t border-border/50">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="font-inter text-foreground hover:text-turquoise transition-colors" 
                onClick={() => setIsMenuOpen(false)}
              >
                בית
              </Link>
              <Link to="/free-lesson" className="font-inter text-turquoise font-semibold hover:text-turquoise/80 transition-colors" onClick={() => setIsMenuOpen(false)}>
                שיעור ניסיון חינם 🎁
              </Link>
              <Link 
                to="/bonus" 
                className="font-inter text-foreground hover:text-turquoise transition-colors" 
                onClick={() => setIsMenuOpen(false)}
              >
                בונוס מיוחד
              </Link>
              <Link 
                to="/bonuses" 
                className="font-inter text-foreground hover:text-turquoise transition-colors" 
                onClick={() => setIsMenuOpen(false)}
              >
                בונוסים נוספים
              </Link>
              {/* ✅ תוקן: מ- "#/bokal-massage" ל- "/bokal-massage" */}
              <Link 
                to="/bokal-massage" 
                className="font-inter text-foreground hover:text-turquoise transition-colors" 
                onClick={() => setIsMenuOpen(false)}
              >
              קורס עיסוי בוקאלי
            </Link>
            <Link to="/kinesio" className="font-inter text-foreground hover:text-turquoise transition-colors" 
                onClick={() => setIsMenuOpen(false)}>
              קורס קנזיו
            </Link>
              <Link 
                to="/faq" 
                className="font-inter text-foreground hover:text-turquoise transition-colors" 
                onClick={() => setIsMenuOpen(false)}
              >
                שאלות ותשובות
              </Link>
              <Link to="/terms" className="font-inter text-foreground hover:text-turquoise transition-colors" onClick={() => setIsMenuOpen(false)}>
                תקנון ותנאי שימוש
              </Link>
              <Link
                to={accountTo}
                className={`font-inter transition-colors ${loggedIn ? "text-turquoise font-semibold" : "text-foreground hover:text-turquoise"}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {accountLabel}
              </Link>
              <Button 
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300 font-inter w-full mt-4" 
                onClick={() => {
                  setIsMenuOpen(false);
                  openPaymentPage();
                }}
                dir="rtl"
              >
                התחילי עכשיו
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
