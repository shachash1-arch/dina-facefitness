import { useEffect, useRef } from "react";
import SEO from "@/components/SEO";
import hero from "@/assets/home/v3/hero.jpg";
import area1 from "@/assets/home/v3/area-1.jpg";
import area2 from "@/assets/home/v3/area-2.jpg";
import area3 from "@/assets/home/v3/area-3.jpg";
import area4 from "@/assets/home/v3/area-4.jpg";
import area5 from "@/assets/home/v3/area-5.jpg";
import area6 from "@/assets/home/v3/area-6.jpg";
import imagine from "@/assets/home/v3/imagine.jpg";
import about from "@/assets/home/v3/about.jpg";
import review1 from "@/assets/home/v3/review-1.jpg";
import review2 from "@/assets/home/reviews/review-2.jpg";
import review3 from "@/assets/home/reviews/review-3.jpg";
import review4 from "@/assets/home/reviews/review-4.jpg";
import review5 from "@/assets/home/reviews/review-5.jpg";
import review6 from "@/assets/home/v3/review-6.jpg";
import review7 from "@/assets/home/v3/review-7.jpg";
import review8 from "@/assets/home/reviews/review-8.jpg";
import ba1 from "@/assets/before-after-1.jpg";
import ba2 from "@/assets/before-after-2.jpg";
import ba3 from "@/assets/before-after-3.jpg";
import ba4 from "@/assets/before-after-4.jpg";
import ba5 from "@/assets/before-after-5.jpg";
import ba6 from "@/assets/before-after-6.jpg";
import ba7 from "@/assets/before-after-7.jpg";
import ba8 from "@/assets/before-after-8.jpg";

// Homepage design "ג3+ · dark top" – ported 1:1 from the approved design canvas.
const PAY_URL = "https://pay.grow.link/f6f456002c02374a1359e1962bbbbeca-MjA1NjI4OQ";

const I = { hero, area1, area2, area3, area4, area5, area6, imagine, about };
const R = [review1, review2, review3, review4, review5, review6, review7, review8];
const BA = [ba1, ba2, ba3, ba4, ba5, ba6, ba7, ba8];

const CSS = `.ffh #buy{scroll-margin-top:110px}
.ffh header{position:sticky;top:0;z-index:50;background:#1F1C20;box-shadow:0 0 0 100vmax #1F1C20,0 1px 0 100vmax #2E2A2E;clip-path:inset(0 -100vmax -1px)}
.ffh *{box-sizing:border-box;min-width:0}
.ffh a{color:#D8B47A}
.ffh a:hover{color:#F0D3A0}
.ffh .wrap{max-width:1200px;margin:0 auto;padding-inline:clamp(16px,5vw,48px)}
.ffh .h2{font-weight:900;font-size:clamp(30px,5vw,60px);line-height:1.02;margin:0;color:#F4EEE6}
.ffh .grid{display:grid;gap:clamp(12px,2vw,22px);grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
.ffh .split{display:grid;gap:clamp(28px,5vw,64px);align-items:center;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
.ffh .btn{display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:0 34px;background:#D8B47A;color:#141214;font-weight:700;font-size:18px;text-decoration:none;border-radius:12px}
.ffh .btn:hover{background:#F0D3A0;color:#141214}
.ffh .muted{color:#E6DFD5}
.ffh .lt .h2,.ffh .gd .h2{color:#141214}
.ffh .lt .muted{color:#3E3731}
.ffh .gd .muted{color:#2A2014}
.ffh .gd .btn{background:#141214;color:#D8B47A}
.ffh .gd .btn:hover{background:#2A262A;color:#F0D3A0}
.ffh h1,.ffh h2,.ffh h3,.ffh .h2,.ffh b,.ffh .btn,.ffh header>span{font-family:'Rubik',sans-serif}
.ffh p,.ffh li{letter-spacing:.005em}
.ffh .dk p,.ffh .dk li{font-weight:500}
.ffh p,.ffh li,.ffh figcaption,.ffh dd{font-weight:500}
.ffh .muted{font-weight:500}
.ffh *{font-family:'Inter','Heebo',sans-serif !important}
.ffh h1,.ffh h2,.ffh h3,.ffh h4,.ffh .h2,.ffh .ff-head{font-family:'Playfair Display','Frank Ruhl Libre',serif !important}
.ffh .nav-full a:not(.btn){}
@media (max-width: 1100px){.ffh .nav-full{display:none !important}
.ffh .nav-mob{display:flex !important}
.ffh .nav-mob-cta{min-height:40px !important;padding:0 16px !important;font-size:15px !important}}
@media (min-width: 1101px){.ffh .nav-drop{display:none !important}}
@media (max-width: 420px){.ffh .nav-mob-cta{display:none !important}}
@media (max-width: 640px){.ffh .hero-btns{flex-direction:column;align-items:stretch !important;gap:12px !important}
.ffh .hero-btns>a{width:100%;justify-content:center;min-height:56px !important;padding:0 20px !important;font-size:18px !important}
.ffh .hero-chips{display:grid !important;grid-template-columns:repeat(3,1fr);gap:8px !important;font-size:13px !important}
.ffh .hero-img{width:90% !important}
.ffh .hero-chips>span{display:flex;align-items:center;justify-content:center;text-align:center;padding:8px 6px !important;border-radius:14px !important;line-height:1.3}}
.ffh .ff-logo,.ffh .ff-logo *{font-family:'Playfair Display',serif !important;font-weight:700 !important;letter-spacing:0 !important;text-transform:none !important}
.ffh ul:not([style*="list-style: none"]){list-style:disc}
.ffh a[data-act="pay"]{cursor:pointer}
`;

const MARKUP = `<div dir="rtl" style="background: #1F1C20; color: #F4EEE6; font-family: 'Heebo', 'Rubik', sans-serif; font-size: clamp(18px,1.5vw,19px); line-height: 1.55">

<header class="wrap" style="display: flex; flex-wrap: wrap; gap: 6px 24px; align-items: center; justify-content: space-between; padding-block: 10px">
<span class="ff-head ff-logo" dir="ltr" style="font-family: 'Playfair Display', serif; font-weight: 700; font-size: 24px; line-height: 1.2; white-space: nowrap">Dina <span class="ff-logo" style="color: #D8B47A">Face Fitness</span></span>
<nav class="nav-full" style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 18px; font-size: 15px; white-space: nowrap"><a href="#/" style="color: #F4EEE6; text-decoration: none">בית</a><a href="#/free-lesson" style="text-decoration: none; font-weight: 700">שיעור ניסיון חינם 🎁</a><a href="#/bokal-massage" style="color: #F4EEE6; text-decoration: none">קורס עיסוי בוקאלי</a><a href="#/kinesio" style="color: #F4EEE6; text-decoration: none">קורס קנזיו</a><a href="#/faq" style="color: #F4EEE6; text-decoration: none">שאלות ותשובות</a><a href="#/terms" style="color: #F4EEE6; text-decoration: none">תקנון ותנאי שימוש</a><a href="#/login" style="color: #F4EEE6; text-decoration: none">כניסה ללקוחות</a><a class="btn" href="${PAY_URL}" target="_blank" rel="noopener noreferrer" style="min-height: 40px; padding: 0 18px; font-size: 15px; white-space: nowrap">התחילי עכשיו</a></nav><div class="nav-mob" style="display: none; align-items: center; gap: 10px"><a class="btn nav-mob-cta" href="${PAY_URL}" target="_blank" rel="noopener noreferrer" style="min-height: 40px; padding: 0 18px; font-size: 15px; white-space: nowrap">התחילי עכשיו</a><button type="button" aria-label="תפריט" aria-expanded="false" data-act="menu" style="width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; background: transparent; border: 1px solid #4A4238; border-radius: 10px; color: #F4EEE6; font-size: 22px; line-height: 1; cursor: pointer">☰</button></div><div class="nav-drop" style="display: none; flex-basis: 100%; border-top: 1px solid #2E2A2E; padding: 8px 0 4px"><div style="padding: 10px 2px; border-bottom: 1px solid #2A262A; font-size: 17px"><a data-act="close" href="#/" style="color: #F4EEE6; text-decoration: none">בית</a></div><div style="padding: 10px 2px; border-bottom: 1px solid #2A262A; font-size: 17px"><a data-act="close" href="#/free-lesson" style="text-decoration: none; font-weight: 700">שיעור ניסיון חינם 🎁</a></div><div style="padding: 10px 2px; border-bottom: 1px solid #2A262A; font-size: 17px"><a data-act="close" href="#/bokal-massage" style="color: #F4EEE6; text-decoration: none">קורס עיסוי בוקאלי</a></div><div style="padding: 10px 2px; border-bottom: 1px solid #2A262A; font-size: 17px"><a data-act="close" href="#/kinesio" style="color: #F4EEE6; text-decoration: none">קורס קנזיו</a></div><div style="padding: 10px 2px; border-bottom: 1px solid #2A262A; font-size: 17px"><a data-act="close" href="#/faq" style="color: #F4EEE6; text-decoration: none">שאלות ותשובות</a></div><div style="padding: 10px 2px; border-bottom: 1px solid #2A262A; font-size: 17px"><a data-act="close" href="#/terms" style="color: #F4EEE6; text-decoration: none">תקנון ותנאי שימוש</a></div><div style="padding: 10px 2px; border-bottom: 1px solid #2A262A; font-size: 17px"><a data-act="close" href="#/login" style="color: #F4EEE6; text-decoration: none">כניסה ללקוחות</a></div><div style="padding: 14px 0 6px"><a class="btn" href="${PAY_URL}" target="_blank" rel="noopener noreferrer" data-act="close" style="width: 100%">התחילי עכשיו</a></div></div>
</header>

<section style="position: relative; overflow: hidden; background-color: #1F1C20; background-image: linear-gradient(135deg, rgba(216,180,122,.10), rgba(31,28,32,0) 60%); color: #F4EEE6; border-bottom: 1px solid #2E2A2E; padding-block: clamp(32px,4.5vw,60px)">
<div style="position: absolute; top: -80px; left: -80px; width: 320px; height: 320px; border-radius: 50%; background: rgba(216,180,122,.14); filter: blur(60px)"></div>
<div style="position: absolute; bottom: -40px; right: -40px; width: 380px; height: 380px; border-radius: 50%; background: rgba(216,180,122,.08); filter: blur(60px)"></div>
<div class="wrap" style="position: relative; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: clamp(28px,4vw,64px); align-items: center">
<div>
<p class="ff-head ff-logo" dir="ltr" style="margin: 0; text-align: right; font-weight: 700; font-size: clamp(34px,4.6vw,58px); line-height: 1.1; background: linear-gradient(135deg,#C9A15E,#F0D9A8 50%,#C9A15E); -webkit-background-clip: text; background-clip: text; color: transparent">No Surgery Face Lift</p>
<h1 style="margin: 12px 0 0; font-weight: 700; font-size: clamp(30px,3.9vw,48px); line-height: 1.15; color: #F4EEE6">הדרך שלך להשקיע בפנים שלך – בצורה טבעית, ממוקדת ומסודרת</h1>
<p style="margin: 18px 0 0; font-size: clamp(18px,1.6vw,21px); line-height: 1.6; color: #D9D1C6">עור שנראה חלק ורענן יותר, פנים חטובות ומודגשות יותר – בלי אימונים של שעה, בלי עשרות תרגילים ובלי לנחש מה לעשות.</p>
<div class="hero-btns" style="display: flex; flex-wrap: wrap; gap: 14px; margin-top: 26px; align-items: center">
<a href="${PAY_URL}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; justify-content: center; min-height: 60px; padding: 0 38px; border-radius: 999px; background: linear-gradient(135deg,#C9A15E,#E9CD94 55%,#A8834A); color: #141214; font-weight: 700; font-size: clamp(18px,1.6vw,21px); text-decoration: none; box-shadow: 0 10px 30px -10px rgba(168,131,74,.55)">אני רוצה להתחיל להתאמן</a>
<a href="#/free-lesson" style="display: inline-flex; align-items: center; min-height: 56px; padding: 0 28px; border-radius: 999px; border: 2px solid #C9A15E; color: #E9CD94; font-weight: 700; text-decoration: none">▶ שיעור ניסיון חינם</a>
</div>
<div class="hero-chips" style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; font-size: 15px">
<span style="background: rgba(255,255,255,.05); border: 1px solid #4A4238; color: #E6DFD5; border-radius: 999px; padding: 6px 16px; box-shadow: 0 1px 3px rgba(0,0,0,.06)">אימון של 22 דקות</span>
<span style="background: rgba(255,255,255,.05); border: 1px solid #4A4238; color: #E6DFD5; border-radius: 999px; padding: 6px 16px; box-shadow: 0 1px 3px rgba(0,0,0,.06)">5 שיעורים + 3 בונוס</span>
<span style="background: rgba(255,255,255,.05); border: 1px solid #4A4238; color: #E6DFD5; border-radius: 999px; padding: 6px 16px; box-shadow: 0 1px 3px rgba(0,0,0,.06)">כל אזורי הפנים והצוואר</span>
</div>
</div>
<div class="hero-img" style="position: relative; width: 100%; max-width: 420px; margin-inline: auto">
<div style="position: absolute; inset: 0; transform: translate(16px,16px); border-radius: 12rem 12rem 24px 24px; background: linear-gradient(135deg,#C9A15E,#E9CD94 55%,#A8834A); opacity: .3"></div>
<img src="${I.hero}" alt="דינה – No Surgery Face Lift" style="position: relative; display: block; width: 100%; aspect-ratio: 4/5; object-fit: cover; object-position: top; border-radius: 12rem 12rem 24px 24px; box-shadow: 0 14px 34px -12px rgba(31,28,32,.35)">
</div>
</div>
</section>

<section class="dk" style="background: #1F1C20; color: #F4EEE6; padding-block: clamp(14px,1.8vw,22px)">
<div class="wrap" style="max-width: 900px">
<p style="margin: 0; font-size: clamp(22px,3vw,34px); font-weight: 500; line-height: 1.4">בדיוק בשביל זה יצרתי את קורס <span dir="ltr" style="color: #D8B47A; white-space: nowrap; unicode-bidi: isolate">No Surgery Face Lift</span>: כדי ללמד אותך לעבוד נכון עם שרירי הפנים, לשפר את מראה העור והפנים ולהתקדם לעבר התוצאה שאת רוצה, בלי לבזבז שעה שלמה מהיום שלך.</p>
<p class="muted" style="margin: 20px 0 0">אחרי חמש שנים של תרגול, למידה, ניסיונות וגם לא מעט טעויות בדרך, הבנתי מה באמת עובד, מה חשוב לתרגל ואיך לבנות אימון פנים ממוקד שאפשר להתמיד בו – וריכזתי את הכל במוצר דיגיטלי אחד.</p>
</div>
</section>

<section class="lt" style="background: #F4EEE6; color: #141214; padding-block: clamp(14px,1.8vw,22px)">
<div class="wrap split" style="align-items: start">
<h2 class="h2" style="color: #141214; font-size: clamp(28px,3.7vw,48px); line-height: 1.12"><span style="white-space: nowrap">כבר ניסית אימוני פנים,</span> <span style="white-space: nowrap">אבל היה לך קשה להתמיד?</span></h2>
<div>
<p style="margin: 0 0 10px; color: #5E564E">אולי גם את מכירה את זה:</p>
<p style="margin: 0; padding: 14px 0; border-bottom: 1px solid #D9CFC2; font-weight: 500">בעבר רכשת קורס או צפית בסרטונים, אבל לא ידעת במה להתחיל.</p><p style="margin: 0; padding: 14px 0; border-bottom: 1px solid #D9CFC2; font-weight: 500">מצאת את עצמך קופצת מתרגיל לתרגיל ומסרטון לסרטון.</p><p style="margin: 0; padding: 14px 0; border-bottom: 1px solid #D9CFC2; font-weight: 500">לא תמיד ידעת אם את מבצעת את התרגילים נכון.</p><p style="margin: 0; padding: 14px 0; border-bottom: 1px solid #D9CFC2; font-weight: 500">האימונים היו ארוכים מדי והיה קשה לפנות להם זמן.</p><p style="margin: 0; padding: 14px 0; border-bottom: 1px solid #D9CFC2; font-weight: 500">לא הייתה לך תוכנית ברורה שאפשר פשוט לפתוח ולעקוב אחריה.</p>
<p style="margin: 20px 0 0; font-weight: 900; font-size: clamp(20px,2.4vw,26px); line-height: 1.3">וכשאין סדר, כשלא יודעים מה לעשות וכמה זמן זה ייקח – קשה מאוד להתמיד.</p>
</div>
</div>
</section>

<section class="dk" style="background: #1F1C20; color: #F4EEE6; padding-block: clamp(14px,1.8vw,22px)">
<div class="wrap">
<h2 class="h2">בדיוק כאן הקורס שלי שונה</h2>
<p class="muted" style="margin: 16px 0 0; max-width: 40em">לא רציתי ליצור עוד אוסף של תרגילים שתצטרכי לחבר בעצמך. רציתי לבנות עבורך שיטה ברורה, שבה את לומדת לא רק מה לעשות, אלא גם איך ולמה. לכן הקורס בנוי משני חלקים:</p>
<div class="grid" style="margin-top: 34px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr))">
<div style="border: 1px solid #3A353A; padding: clamp(22px,3vw,36px)"><b style="font-size: 72px; font-weight: 900; color: #D8B47A; line-height: 1">1</b><h3 style="margin: 8px 0; font-size: 26px; font-weight: 700">לימוד והבנה</h3><p class="muted" style="margin: 0">שיעורים מפורטים שבהם תלמדי להכיר את שרירי הפנים, להבין את אופן העבודה הנכון וללמוד כיצד לבצע את הטכניקות בצורה מדויקת ומודעת.</p></div>
<div style="border: 1px solid #3A353A; padding: clamp(22px,3vw,36px)"><b style="font-size: 72px; font-weight: 900; color: #D8B47A; line-height: 1">2</b><h3 style="margin: 8px 0; font-size: 26px; font-weight: 700">אימון מלא ומוכן לביצוע</h3><p class="muted" style="margin: 0">אימון רציף ומסודר של 22 דקות בלבד, שבו כל התרגילים כבר מסודרים לפי הסדר. פשוט פותחת את האימון ומתרגלת.</p></div>
</div>
</div>
</section>

<section class="dk" style="background: #1F1C20; color: #F4EEE6; padding-block: clamp(14px,1.8vw,22px)">
<div class="wrap">
<p style="margin: 0; font-weight: 900; font-size: clamp(44px,8vw,92px); line-height: .9; color: #D8B47A">22 דקות.</p>
<p style="margin: 6px 0 0; font-weight: 900; font-size: clamp(30px,5vw,60px); line-height: 1">אימון אחד. כל הפנים.</p>
<p class="muted" style="margin: 16px 0 0; max-width: 36em">אימון מקיף שעובר מהדקולטה והצוואר ועד לחלק העליון של הפנים. במהלך האימון נעבוד על:</p>
<div class="grid" style="margin-top: 32px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 130px), 1fr))">
<figure style="margin: 0"><img src="${I.area1}" alt="הכנה לימפטית, צוואר וקו הלסת" style="width: 100%; aspect-ratio: 1; object-fit: cover; display: block"><figcaption style="padding-top: 12px; display: flex; gap: 12px"><span style="color: #D8B47A; font-weight: 900">1</span><span><b style="display: block; font-weight: 700">הכנה לימפטית, צוואר וקו הלסת</b><span class="muted" style="font-size: 17px">עבודה על אזור הצוואר, קו הלסת והסנטר.</span></span></figcaption></figure><figure style="margin: 0"><img src="${I.area2}" alt="לחיים ועצמות לחיים" style="width: 100%; aspect-ratio: 1; object-fit: cover; display: block"><figcaption style="padding-top: 12px; display: flex; gap: 12px"><span style="color: #D8B47A; font-weight: 900">2</span><span><b style="display: block; font-weight: 700">לחיים ועצמות לחיים</b><span class="muted" style="font-size: 17px">עבודה על שרירי מרכז הפנים.</span></span></figcaption></figure><figure style="margin: 0"><img src="${I.area3}" alt="אזור הפה והשפתיים" style="width: 100%; aspect-ratio: 1; object-fit: cover; display: block"><figcaption style="padding-top: 12px; display: flex; gap: 12px"><span style="color: #D8B47A; font-weight: 900">3</span><span><b style="display: block; font-weight: 700">אזור הפה והשפתיים</b><span class="muted" style="font-size: 17px">טכניקות ממוקדות לעבודה עם השרירים סביב הפה.</span></span></figcaption></figure><figure style="margin: 0"><img src="${I.area4}" alt="אזור העיניים" style="width: 100%; aspect-ratio: 1; object-fit: cover; display: block"><figcaption style="padding-top: 12px; display: flex; gap: 12px"><span style="color: #D8B47A; font-weight: 900">4</span><span><b style="display: block; font-weight: 700">אזור העיניים</b><span class="muted" style="font-size: 17px">עבודה מודעת על השרירים שמסביב לעיניים.</span></span></figcaption></figure><figure style="margin: 0"><img src="${I.area5}" alt="המצח ובין הגבות" style="width: 100%; aspect-ratio: 1; object-fit: cover; display: block"><figcaption style="padding-top: 12px; display: flex; gap: 12px"><span style="color: #D8B47A; font-weight: 900">5</span><span><b style="display: block; font-weight: 700">המצח ובין הגבות</b><span class="muted" style="font-size: 17px">הפחתת קמטים.</span></span></figcaption></figure><figure style="margin: 0"><img src="${I.area6}" alt="יציבה נכונה" style="width: 100%; aspect-ratio: 1; object-fit: cover; display: block"><figcaption style="padding-top: 12px; display: flex; gap: 12px"><span style="color: #D8B47A; font-weight: 900">6</span><span><b style="display: block; font-weight: 700">יציבה נכונה</b><span class="muted" style="font-size: 17px">חלק בלתי נפרד מהעבודה על הפנים והצוואר.</span></span></figcaption></figure>
</div>
<p style="margin: 40px 0 0; max-width: 30em; font-weight: 700; font-size: clamp(20px,2.6vw,28px); line-height: 1.3">המטרה היא לא לעשות כמה שיותר תרגילים, אלא לדעת לעבוד נכון, במיקוד ובסדר הנכון.</p>
</div>
</section>

<section class="lt" style="background: #F4EEE6; color: #141214; padding-block: clamp(14px,1.8vw,22px)">
<div class="wrap split">
<div>
<h2 class="h2">מה תוכלי לשפר באמצעות אימון הפנים?</h2>
<ul style="font-size: 16px; line-height: 1.5; list-style: none; margin: 24px 0 0; padding: 0">
<li style="padding: 8px 0; border-bottom: 1px solid #D3C7B5; display: flex; gap: 12px"><span style="color: #8A6A30">—</span><span><b style="font-weight: 800">קמטים וקמטוטים</b> – עבודה על שרירי הפנים והרפיית מתח מיותר, במטרה לשפר את מראה הקמטים והקמטוטים.</span></li><li style="padding: 8px 0; border-bottom: 1px solid #D3C7B5; display: flex; gap: 12px"><span style="color: #8A6A30">—</span><span><b style="font-weight: 800">קו הלסת והסנטר</b> – עבודה ממוקדת על שרירי האזור, למראה קו לסת מודגש ומוגדר יותר.</span></li><li style="padding: 8px 0; border-bottom: 1px solid #D3C7B5; display: flex; gap: 12px"><span style="color: #8A6A30">—</span><span><b style="font-weight: 800">הצוואר</b> – עבודה על שרירי הצוואר לשיפור מראהו ולתחושה של אזור חזק ומטופח יותר.</span></li><li style="padding: 8px 0; border-bottom: 1px solid #D3C7B5; display: flex; gap: 12px"><span style="color: #8A6A30">—</span><span><b style="font-weight: 800">הדקולטה</b> – עבודה על האזור שבין הצוואר לחזה, לשיפור מראה העור והקמטוטים.</span></li><li style="padding: 8px 0; border-bottom: 1px solid #D3C7B5; display: flex; gap: 12px"><span style="color: #8A6A30">—</span><span><b style="font-weight: 800">אזור העיניים</b> – עבודה על השרירים סביב העיניים לשיפור מראה האזור ולמראה רענן וערני יותר.</span></li><li style="padding: 8px 0; border-bottom: 1px solid #D3C7B5; display: flex; gap: 12px"><span style="color: #8A6A30">—</span><span><b style="font-weight: 800">המצח ובין הגבות</b> – לימוד שליטה בשרירי המצח, זיהוי מתח והרגלי הבעה, ועבודה על שיפור מראה הקמטוטים באזור.</span></li><li style="padding: 8px 0; border-bottom: 1px solid #D3C7B5; display: flex; gap: 12px"><span style="color: #8A6A30">—</span><span><b style="font-weight: 800">השפתיים והאזור סביב הפה</b> – עבודה על השרירים סביב הפה, שיפור השליטה בהם וטיפוח מראה השפתיים.</span></li><li style="padding: 8px 0; border-bottom: 1px solid #D3C7B5; display: flex; gap: 12px"><span style="color: #8A6A30">—</span><span><b style="font-weight: 800">הלחיים ועצמות הלחיים</b> – עבודה על שרירי הלחיים למראה מלא, חיוני ומודגש יותר.</span></li>
</ul>
<p style="margin: 18px 0 0; font-weight: 700">המטרה היא לא רק לחזק את שרירי הפנים, אלא גם ללמוד להרפות אותם כשצריך ולעבוד איתם בצורה מודעת ומדויקת.</p>
<p class="muted" style="margin: 10px 0 0; font-size: 17px">חשוב לדעת: כל פנים שונות, והתוצאות משתנות מאישה לאישה בהתאם למבנה הפנים, למצב ההתחלתי ולעקביות בתרגול.</p>
</div>
<div>
<img data-ba src="${BA[0]}" alt="לפני ואחרי" style="width: 100%; display: block">
<div style="display: flex; align-items: center; justify-content: space-between; padding-top: 14px"><button type="button" data-act="baPrev" aria-label="הקודמת" style="width: 52px; height: 52px; border: 1px solid #D8B47A; background: transparent; color: #8A6A30; font-size: 20px; border-radius: 4px">→</button><span dir="ltr" class="muted"><span data-ba-no>1</span> / 8</span><button type="button" data-act="baNext" aria-label="הבאה" style="width: 52px; height: 52px; border: 0; background: #D8B47A; color: #141214; font-size: 20px; border-radius: 4px">←</button></div>
</div>
</div>
</section>

<section class="gd" style="background: #D8B47A; color: #141214; padding-block: clamp(14px,1.8vw,22px)">
<div class="wrap split">
<div>
<h2 class="h2">מה אומרות המתאמנות שלי</h2>
<p class="muted" style="margin: 14px 0 0">הודעות אמיתיות שקיבלתי ממתאמנות.</p>
<div style="display: grid; gap: 10px; margin-top: 22px"><button type="button" data-rev="0" style="text-align: right; font: inherit; color: inherit; cursor: pointer; margin: 0; padding: 12px 16px; background: rgba(0,0,0,.06); border: 0; border-right: 3px solid currentColor; border-radius: 4px; font-weight: 700; font-size: clamp(17px,1.9vw,20px); line-height: 1.4; opacity: 1">״היום שאלו אותי אם עשיתי בוטוקס.. מיותר לציין שלא״</button><button type="button" data-rev="5" style="text-align: right; font: inherit; color: inherit; cursor: pointer; margin: 0; padding: 12px 16px; background: rgba(0,0,0,.06); border: 0; border-right: 3px solid currentColor; border-radius: 4px; font-weight: 700; font-size: clamp(17px,1.9vw,20px); line-height: 1.4; opacity: 0.6">״שמתי לב שממש חזרתי להראות כמו בשנות ה-20 שלי״</button><button type="button" data-rev="6" style="text-align: right; font: inherit; color: inherit; cursor: pointer; margin: 0; padding: 12px 16px; background: rgba(0,0,0,.06); border: 0; border-right: 3px solid currentColor; border-radius: 4px; font-weight: 700; font-size: clamp(17px,1.9vw,20px); line-height: 1.4; opacity: 0.6">״הקורס שלך פשוט שלמות של קורס״</button></div>
</div>
<div style="justify-self: center; width: min(100%, 410px); display: flex; flex-direction: column; align-items: center; gap: 14px">
<div style="width: 100%; aspect-ratio: 9 / 18; background: #000; border: 1px solid #B8955C; border-radius: 52px; padding: 12px">
<div style="height: 100%; border-radius: 42px; background: #EFE7DD; display: flex; align-items: center; padding: 6px; overflow: hidden"><img data-shot src="${R[0]}" alt="צילום מסך של ההמלצה" style="width: 100%; border-radius: 10px; display: block; max-height: 100%; object-fit: contain"></div>
</div>
<div style="display: flex; align-items: center; gap: 14px" dir="rtl"><button type="button" aria-label="ההמלצה הקודמת" data-act="revPrev" style="display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid currentColor; background: transparent; color: inherit; cursor: pointer; padding: 0"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"></path></svg></button><span dir="ltr" style="font-weight: 700; min-width: 48px; text-align: center"><span data-shot-no>1</span> / 8</span><button type="button" aria-label="ההמלצה הבאה" data-act="revNext" style="display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid currentColor; background: transparent; color: inherit; cursor: pointer; padding: 0"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"></path></svg></button></div><div style="display: flex; gap: 7px" dir="rtl"><button type="button" aria-label="המלצה 1" data-dot="0" style="width: 9px; height: 9px; border-radius: 50%; border: 0; padding: 0; background: currentColor; opacity: 1; cursor: pointer"></button><button type="button" aria-label="המלצה 2" data-dot="1" style="width: 9px; height: 9px; border-radius: 50%; border: 0; padding: 0; background: currentColor; opacity: 0.3; cursor: pointer"></button><button type="button" aria-label="המלצה 3" data-dot="2" style="width: 9px; height: 9px; border-radius: 50%; border: 0; padding: 0; background: currentColor; opacity: 0.3; cursor: pointer"></button><button type="button" aria-label="המלצה 4" data-dot="3" style="width: 9px; height: 9px; border-radius: 50%; border: 0; padding: 0; background: currentColor; opacity: 0.3; cursor: pointer"></button><button type="button" aria-label="המלצה 5" data-dot="4" style="width: 9px; height: 9px; border-radius: 50%; border: 0; padding: 0; background: currentColor; opacity: 0.3; cursor: pointer"></button><button type="button" aria-label="המלצה 6" data-dot="5" style="width: 9px; height: 9px; border-radius: 50%; border: 0; padding: 0; background: currentColor; opacity: 0.3; cursor: pointer"></button><button type="button" aria-label="המלצה 7" data-dot="6" style="width: 9px; height: 9px; border-radius: 50%; border: 0; padding: 0; background: currentColor; opacity: 0.3; cursor: pointer"></button><button type="button" aria-label="המלצה 8" data-dot="7" style="width: 9px; height: 9px; border-radius: 50%; border: 0; padding: 0; background: currentColor; opacity: 0.3; cursor: pointer"></button></div><p style="margin: 0; font-size: 16px; font-weight: 600; line-height: 1.4; opacity: .9; text-align: center">* צילומי מסך אמיתיים של הודעות ממתאמנות</p>
</div>
<div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: -16px; grid-column: 1 / -1"><a class="btn" href="${PAY_URL}" target="_blank" rel="noopener noreferrer">אני רוצה להתחיל להתאמן</a><a href="#/free-lesson" style="display: inline-flex; align-items: center; min-height: 56px; padding: 0 28px; border: 1px solid #141214; border-radius: 12px; color: #141214; font-weight: 700; text-decoration: none">שיעור ניסיון חינם</a></div>
</div>
</section>

<section id="inside" class="lt" style="background: #F4EEE6; color: #141214; padding-block: clamp(14px,1.8vw,22px)">
<div class="wrap">
<h2 class="h2" style="color: #141214">מה מחכה לך בתוך הקורס?</h2>
<p style="margin: 14px 0 0; color: #5E564E">5 שיעורים שילוו אותך שלב אחר שלב, ועוד 3 שיעורי בונוס:</p>
<h3 style="margin: 32px 0 0; font-weight: 900; font-size: clamp(20px,2.4vw,26px)">5 שיעורי הקורס</h3>
<ol style="list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 14px 16px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr))">
<li style="display: flex; gap: 16px; align-items: flex-start; padding: 18px 20px; border: 1px solid rgba(156,122,63,0.55); border-radius: 14px; background: #FFFFFF; box-shadow: 0 6px 18px rgba(20,18,20,.07)"><b style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; background: #9C7A3F; color: #FFFFFF; font-weight: 800; font-size: 17px; flex: none">1</b><span><b style="display: block; font-weight: 700">עבודה על המערכת הלימפטית, זרימת הדם והצוואר</b><span style="display: block; opacity: .82; font-size: .94em; margin-top: 2px">תרגילים לשיפור זרימת הדם והלימפה, חיזוק ושיפור אזור הצוואר והדקולטה.</span><span style="display: inline-block; margin-top: 10px; padding: 3px 12px; border-radius: 999px; background: rgba(156,122,63,0.16); color: #5E4520; font-size: 14px; font-weight: 700">בסיס חשוב לכל התרגול</span></span></li><li style="display: flex; gap: 16px; align-items: flex-start; padding: 18px 20px; border: 1px solid rgba(156,122,63,0.55); border-radius: 14px; background: #FFFFFF; box-shadow: 0 6px 18px rgba(20,18,20,.07)"><b style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; background: #9C7A3F; color: #FFFFFF; font-weight: 800; font-size: 17px; flex: none">2</b><span><b style="display: block; font-weight: 700">השליש התחתון של הפנים</b><span style="display: block; opacity: .82; font-size: .94em; margin-top: 2px">סנטר, שפתיים, לחיים, שרירי לעיסה, אף, קו לסת ותרגילים נגד סנטר כפול.</span><span style="display: inline-block; margin-top: 10px; padding: 3px 12px; border-radius: 999px; background: rgba(156,122,63,0.16); color: #5E4520; font-size: 14px; font-weight: 700">מיקוד באזור התחתון</span></span></li><li style="display: flex; gap: 16px; align-items: flex-start; padding: 18px 20px; border: 1px solid rgba(156,122,63,0.55); border-radius: 14px; background: #FFFFFF; box-shadow: 0 6px 18px rgba(20,18,20,.07)"><b style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; background: #9C7A3F; color: #FFFFFF; font-weight: 800; font-size: 17px; flex: none">3</b><span><b style="display: block; font-weight: 700">עיניים ומצח</b><span style="display: block; opacity: .82; font-size: .94em; margin-top: 2px">תרגילים מדויקים לחיזוק אזור העיניים, הרמת העפעפיים והחלקת המצח.</span><span style="display: inline-block; margin-top: 10px; padding: 3px 12px; border-radius: 999px; background: rgba(156,122,63,0.16); color: #5E4520; font-size: 14px; font-weight: 700">מיקוד באזור העליון</span></span></li><li style="display: flex; gap: 16px; align-items: flex-start; padding: 18px 20px; border: 1px solid rgba(156,122,63,0.55); border-radius: 14px; background: #FFFFFF; box-shadow: 0 6px 18px rgba(20,18,20,.07)"><b style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; background: #9C7A3F; color: #FFFFFF; font-weight: 800; font-size: 17px; flex: none">4</b><span><b style="display: block; font-weight: 700">תרגילים ליציבה נכונה</b><span style="display: block; opacity: .82; font-size: .94em; margin-top: 2px">תרגילים לשיפור היציבה, שמשפיעה באופן ישיר על מראה הפנים.</span><span style="display: inline-block; margin-top: 10px; padding: 3px 12px; border-radius: 999px; background: rgba(156,122,63,0.16); color: #5E4520; font-size: 14px; font-weight: 700">יציבה</span></span></li><li style="display: flex; gap: 16px; align-items: flex-start; padding: 18px 20px; border: 1px solid rgba(156,122,63,0.55); border-radius: 14px; background: #FFFFFF; box-shadow: 0 6px 18px rgba(20,18,20,.07)"><b style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; background: #9C7A3F; color: #FFFFFF; font-weight: 800; font-size: 17px; flex: none">5</b><span><b style="display: block; font-weight: 700">שיעור מלא ללא הסברים</b><span style="display: block; opacity: .82; font-size: .94em; margin-top: 2px">כל התרגילים מהדקולטה ועד קודקוד הראש ברצף אחד – מושלם לתרגול יומי.</span><span style="display: inline-block; margin-top: 10px; padding: 3px 12px; border-radius: 999px; background: rgba(156,122,63,0.16); color: #5E4520; font-size: 14px; font-weight: 700">שיעור מקיף · 22 דקות</span></span></li>
</ol>
<h3 style="margin: 40px 0 0; font-weight: 900; font-size: clamp(20px,2.4vw,26px)">3 שיעורי בונוס</h3>
<div style="display: grid; gap: 16px; margin-top: 12px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))">
<div style="border: 2px solid #9C7A3F; border-radius: 18px; background: rgba(156,122,63,0.1); padding: 22px 24px; box-shadow: 0 8px 22px rgba(20,18,20,.08)"><span style="display: inline-flex; align-items: center; gap: 8px; background: #9C7A3F; color: #FFFFFF; font-weight: 800; font-size: 16px; border-radius: 999px; padding: 6px 16px"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"></rect><path d="M12 8v13"></path><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"></path><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"></path></svg>בונוס 1</span><h4 style="margin: 14px 0 6px; font-size: clamp(20px,2.2vw,24px); font-weight: 800; line-height: 1.25">תרגילים מתקדמים</h4><p style="margin: 0; opacity: .85; line-height: 1.6">תרגילים מורכבים יותר לתוצאות מתקדמות ולשיפור מואץ.</p><span style="display: inline-block; margin-top: 10px; padding: 3px 12px; border-radius: 999px; background: rgba(156,122,63,0.16); color: #5E4520; font-size: 14px; font-weight: 700">רמה מתקדמת</span></div><div style="border: 2px solid #9C7A3F; border-radius: 18px; background: rgba(156,122,63,0.1); padding: 22px 24px; box-shadow: 0 8px 22px rgba(20,18,20,.08)"><span style="display: inline-flex; align-items: center; gap: 8px; background: #9C7A3F; color: #FFFFFF; font-weight: 800; font-size: 16px; border-radius: 999px; padding: 6px 16px"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"></rect><path d="M12 8v13"></path><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"></path><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"></path></svg>בונוס 2</span><h4 style="margin: 14px 0 6px; font-size: clamp(20px,2.2vw,24px); font-weight: 800; line-height: 1.25">תרגילים לאצבעות הרגליים</h4><p style="margin: 0; opacity: .85; line-height: 1.6">קשר ישיר לעמוד השדרה וליציבה נכונה.</p></div><div style="border: 2px solid #9C7A3F; border-radius: 18px; background: rgba(156,122,63,0.1); padding: 22px 24px; box-shadow: 0 8px 22px rgba(20,18,20,.08)"><span style="display: inline-flex; align-items: center; gap: 8px; background: #9C7A3F; color: #FFFFFF; font-weight: 800; font-size: 16px; border-radius: 999px; padding: 6px 16px"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"></rect><path d="M12 8v13"></path><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"></path><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"></path></svg>בונוס 3</span><h4 style="margin: 14px 0 6px; font-size: clamp(20px,2.2vw,24px); font-weight: 800; line-height: 1.25">תרגילים לשרירי רצפת האגן</h4><p style="margin: 0; opacity: .85; line-height: 1.6">משפיעים בעקיפין על המראה, היציבה והתחושה הכללית.</p></div>
</div>
<p style="margin: 28px 0 0; font-weight: 900; font-size: clamp(20px,2.6vw,28px)">בשיעור 5 מחכה לך אימון מלא ורציף של 22 דקות, שמחבר את כל העבודה לתוכנית אחת ברורה.</p>

</div>
</section>
<section id="buy" class="gd" style="background: #D8B47A; color: #141214; border-top: 1px solid #B8955C; padding-block: clamp(14px,1.8vw,22px); text-align: center">
<div class="wrap" style="max-width: 760px">
<p style="margin: 0; color: #141214; font-weight: 700">פחות חיפוש · פחות ניחושים · יותר מיקוד</p>
<h2 class="h2" style="margin-top: 12px">מוכנה להתחיל להשקיע בעצמך?</h2>
<p class="muted" style="margin: 16px 0 0">5 שיעורים + 3 בונוס · אימון פנים מלא של 22 דקות · הסברים והדגמות מפורטות · כל אזורי הפנים והצוואר · טכניקות מתקדמות ובונוסים</p>
<p style="margin: 28px 0 0"><b style="font-size: clamp(56px,8vw,88px); font-weight: 900; color: #141214; line-height: 1">229 ₪</b> <s class="muted" style="font-size: 24px">279 ₪</s></p>
<a class="btn" href="${PAY_URL}" target="_blank" rel="noopener noreferrer" style="margin-top: 22px; width: 100%; max-width: 440px">אני רוצה להתחיל להתאמן</a>
<p class="muted" style="margin: 20px 0 0">אל תחכי לרגע שבו יהיה לך יותר זמן. תתחילי עם 22 דקות שאת מקדישה לעצמך.</p>
</div>
</section>

<section class="dk" style="background: #1F1C20; color: #F4EEE6; padding-block: clamp(14px,1.8vw,22px)">
<div class="wrap split">
<img src="${I.imagine}" alt="דינה מתרגלת" style="width: 100%; max-width: 480px; justify-self: center; aspect-ratio: 1; object-fit: cover; object-position: center 20%">
<div>
<h2 class="h2">תדמייני איך זה יכול להרגיש…</h2>
<p class="muted" style="margin: 18px 0 0">תדמייני שאת מסתכלת במראה ורואה פנים שנראות רעננות, חיוניות ומטופחות יותר. שאת מרגישה בטוחה יותר בעור שלך, ולא מחפשת כל הזמן מה לשנות או להסתיר. שאת יודעת בדיוק איך לעבוד עם שרירי הפנים שלך – בלי לנחש ובלי להקדיש שעות מול המסך.</p>
<p style="margin: 16px 0 0; color: #D8B47A; font-weight: 700; font-size: 21px">רק 22 דקות שבהן את עוצרת הכול ומשקיעה בעצמך.</p>
<p style="margin: 10px 0 0; font-weight: 700">והכי חשוב? יש לך תוכנית ברורה שאת יודעת איך לבצע ויכולה לשלב בשגרה שלך.</p>
<div style="display: flex; margin-top: 22px"><a class="btn" href="${PAY_URL}" target="_blank" rel="noopener noreferrer">אני רוצה להתחיל עכשיו</a></div>
</div>
</div>
</section>

<section id="about" class="lt" style="background: #F4EEE6; color: #141214; padding-block: clamp(14px,1.8vw,22px)">
<div class="wrap split">
<div>
<h2 class="h2">נעים להכיר, אני דינה.</h2>
<p style="margin: 18px 0 0">התחלתי ללמוד ולחקור את עולם אימון הפנים מתוך רצון למצוא דרך טבעית ומודעת לטפח את הפנים שלי.</p>
<p class="muted" style="margin: 12px 0 0">במשך חמש שנים תרגלתי, למדתי, התנסיתי, בדקתי וגם טעיתי. הבנתי שלא צריך עשרות תרגילים או אימונים ארוכים – צריך להבין את הפנים, להכיר את השרירים ולדעת איך לעבוד איתם. היום אני מלמדת נשים לעבוד עם שרירי הפנים בצורה מודעת, מקצועית וטבעית.</p>
<p style="margin: 18px 0 0; color: #8A6A30; font-weight: 700">מדריכה בוגרת מוסמכת Face Fitness Academy</p>
</div>
<img src="${I.about}" alt="דינה" style="width: 100%; max-width: 360px; justify-self: center; aspect-ratio: 4 / 5; object-fit: cover">
</div>
</section>

<section class="dk" style="background: #1F1C20; color: #F4EEE6; padding-block: clamp(14px,1.8vw,22px)">
<div class="wrap">
<h2 class="h2">למי הקורס מתאים – ולמי פחות?</h2>
<div class="grid" style="margin-top: 30px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr))">
<div style="border: 1px solid #3A353A; padding: clamp(22px,3vw,34px)"><h3 style="margin: 0 0 12px; font-size: 22px; color: #D8B47A">הקורס מתאים לך אם:</h3><ul style="margin: 0; padding-inline-start: 20px; display: grid; gap: 6px"><li>את רוצה לשפר את מראה הפנים והעור בדרך טבעית.</li><li>את רוצה ללמוד לעבוד נכון עם שרירי הפנים – גם לחזק וגם להרפות.</li><li>את מעוניינת במראה פנים רענן, חיוני ומטופח יותר.</li><li>את מחפשת שגרת אימון מסודרת וממוקדת שאפשר לשלב בחיי היומיום.</li><li>את רוצה להתחיל להכיר את עולם אימון הפנים. הקורס יכול להתאים מגיל 16 ומעלה.</li></ul></div>
<div style="border: 1px solid #3A353A; padding: clamp(22px,3vw,34px)"><h3 style="margin: 0 0 12px; font-size: 22px; color: #D8B47A">מתי כדאי להמתין או לקבל אישור רפואי?</h3><ul class="muted" style="margin: 0; padding-inline-start: 20px; display: grid; gap: 6px"><li>פצעים מוגלתיים, דלקת או זיהום פעיל באזור הפנים – מומלץ להמתין ולקבל הנחיה מרופא עור.</li><li>רוזציאה פעילה או עור דלקתי ואדמומי – חשוב להתייעץ עם רופא עור.</li><li>הרפס פעיל – יש להמתין עד להחלמה מלאה.</li><li>מחלה הורמונלית או מצב רפואי שמשפיע על העור – מומלץ להתייעץ עם הרופא המטפל.</li><li>מחלה אונקולוגית או טיפולים – אסור לתרגל בשלב זה. לאחר סיום הטיפולים ניתן לחזור לתרגל באישור הרופא המטפל.</li></ul></div>
</div>
<p class="muted" style="margin: 18px 0 0; font-size: 17px">הקורס הוא תוכנית אימון וטיפוח ואינו תחליף לייעוץ או לטיפול רפואי. במקרה של ספק, חשוב לקבל אישור רפואי לפני תחילת התרגול.</p>
</div>
</section>
</div>`;

const Index = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let ri = 0;
    let bi = 0;
    const q = <T extends Element>(s: string) => el.querySelector<T>(s);
    const qa = <T extends Element>(s: string) => Array.from(el.querySelectorAll<T>(s));

    const showReview = (i: number) => {
      ri = ((i % 8) + 8) % 8;
      const img = q<HTMLImageElement>("[data-shot]");
      if (img) img.src = R[ri];
      const no = q<HTMLElement>("[data-shot-no]");
      if (no) no.textContent = String(ri + 1);
      qa<HTMLElement>("[data-dot]").forEach((b) => (b.style.opacity = Number(b.dataset.dot) === ri ? "1" : "0.3"));
      qa<HTMLElement>("[data-rev]").forEach((b) => (b.style.opacity = Number(b.dataset.rev) === ri ? "1" : "0.6"));
    };
    const showBA = (i: number) => {
      bi = ((i % 8) + 8) % 8;
      const img = q<HTMLImageElement>("[data-ba]");
      if (img) img.src = BA[bi];
      const no = q<HTMLElement>("[data-ba-no]");
      if (no) no.textContent = String(bi + 1);
    };
    const setMenu = (open: boolean) => {
      const drop = q<HTMLElement>(".nav-drop");
      if (drop) drop.style.display = open ? "block" : "none";
      const btn = q<HTMLElement>('[data-act="menu"]');
      if (btn) {
        btn.textContent = open ? "✕" : "☰";
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      }
    };

    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const act = t.closest<HTMLElement>("[data-act]");
      const a = t.closest<HTMLAnchorElement>("a");
      if (act) {
        const k = act.dataset.act;
        if (k === "menu") { const d = q<HTMLElement>(".nav-drop"); setMenu(!d || d.style.display !== "block"); return; }
        if (k === "close") setMenu(false);
        if (k === "pay") { e.preventDefault(); window.open(PAY_URL, "_blank", "noopener,noreferrer"); return; }
        if (k === "revPrev") return showReview(ri - 1);
        if (k === "revNext") return showReview(ri + 1);
        if (k === "baPrev") return showBA(bi - 1);
        if (k === "baNext") return showBA(bi + 1);
      }
      const rev = t.closest<HTMLElement>("[data-rev]");
      if (rev) return showReview(Number(rev.dataset.rev));
      const dot = t.closest<HTMLElement>("[data-dot]");
      if (dot) return showReview(Number(dot.dataset.dot));
      if (a && a.getAttribute("href") === "#buy") {
        e.preventDefault();
        setMenu(false);
        document.getElementById("buy")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (a && (a.getAttribute("href") || "").startsWith("#/")) {
        window.scrollTo(0, 0);
      }
    };
    el.addEventListener("click", onClick);

    const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    const timer = window.setInterval(() => { if (!(mq && mq.matches)) showReview(ri + 1); }, 4500);
    return () => { el.removeEventListener("click", onClick); window.clearInterval(timer); };
  }, []);

  return (
    <div className="ffh" lang="he">
      <SEO
        title="No Surgery Face Lift – אימון פנים טבעי עם דינה"
        description="קורס אימון פנים דיגיטלי: 5 שיעורים, 3 שיעורי בונוס ואימון מלא של 22 דקות לכל הפנים והצוואר – בדרך טבעית, ממוקדת ומסודרת."
      />
      <style>{CSS}</style>
      <div ref={root} dangerouslySetInnerHTML={{ __html: MARKUP }} />
    </div>
  );
};

export default Index;
