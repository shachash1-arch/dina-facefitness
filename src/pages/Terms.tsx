import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";

// The terms text lives in public/terms.html (one source of truth, also linked from Grow);
// this page shows it inside the site, with the menu and footer.
const Terms = () => {
  const [html, setHtml] = useState("");
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "תקנון ותנאי שימוש | Dina Face Fitness";
    fetch("/terms.html", { cache: "no-cache" })
      .then((r) => r.text())
      .then((t) => {
        const doc = new DOMParser().parseFromString(t, "text/html");
        const box = doc.querySelector(".container") || doc.body;
        box.querySelectorAll("script, style").forEach((n) => n.remove());
        setHtml(box.innerHTML);
      })
      .catch(() => setHtml("<p>לא ניתן לטעון את התקנון כרגע. נסי לרענן את הדף.</p>"));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-soft" dir="rtl">
      <Navigation />
      <main className="max-w-3xl mx-auto px-4 pt-28 pb-8">
        <article
          className="bg-white rounded-3xl shadow-elegant p-6 md:p-10 text-gray-700 leading-relaxed
            [&_h1]:font-playfair [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-turquoise [&_h1]:mb-4
            [&_h2]:font-playfair [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:mt-8 [&_h2]:mb-2
            [&_p]:my-2 [&_a]:text-turquoise [&_a]:underline"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </main>
    </div>
  );
};

export default Terms;
