import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";

// Kinesio course page – draft: waiting for the course text (description, what's inside, price).
const PAY_URL = "https://pay.grow.link/683108334ac325d569c5949fce026da4-MzA2MzQ5Mw";

const Kinesio = () => (
  <>
    <SEO title="קורס קנזיו | Dina Face Fitness" description="קורס קנזיו טייפ לפנים עם דינה." />
    <Navigation />
    <main dir="rtl" className="min-h-screen bg-gradient-hero pt-28 pb-16">
      <section className="container mx-auto px-6 text-center max-w-3xl">
        <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
          <span className="bg-gradient-primary bg-clip-text text-transparent">קורס קנזיו</span>
        </h1>
        <a
          href={PAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-gradient-primary hover:shadow-glow transition-all duration-300 text-lg px-10 py-4 rounded-full font-bold"
        >
          לרכישת הקורס
        </a>
      </section>
    </main>
  </>
);

export default Kinesio;
