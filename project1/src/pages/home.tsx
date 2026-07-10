import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, MessageSquarePlus } from "lucide-react";
import Navbar from "../components/Navbar";
import Worldmap from "../components/WorldMap";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import FeedbackForm from "../components/FeedbackForm";
import LatestArticles from "../components/home/LatestArticles";
import FeaturedJournals from "../components/home/FeaturedJournals";
import TopCountries from "../components/home/TopCountries";

function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="relative min-h-screen scroll-smooth bg-background text-foreground">
      <Navbar />

      {/* Feedback Button */}
      <div className="fixed right-0 top-1/2 z-40 -translate-y-1/2 transform">
        <motion.button
          initial={{ x: 100 }}
          animate={{ x: 0 }}
          whileHover={{ x: -5 }}
          onClick={() => setIsFeedbackOpen(true)}
          className="rounded-l-xl bg-brand px-5 py-4 text-brand-foreground shadow-lg transition-colors hover:bg-brand/90"
        >
          <span
            className="flex items-center gap-2 rotate-180 font-semibold"
            style={{ writingMode: "vertical-rl" }}
          >
            <MessageSquarePlus size={20} />
            Feedback
          </span>
        </motion.button>
      </div>

      <FeedbackForm
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />

      {/* Scroll to top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 rounded-full bg-brand p-4 text-brand-foreground shadow-lg transition-colors"
            aria-label="Scroll to top"
          >
            <ChevronUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      <main>
        <Hero />

        {/* --- Backend-driven content: the researcher's lifeline --- */}
        <LatestArticles />

        <FeaturedJournals />

        <TopCountries />

        {/* Map + Stats — user asked to leave the map alone */}
        <section id="journalexplorer" className="py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-16">
            <div className="mb-8">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                Explore the map
              </p>
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                Journals by country
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                Click a country to jump straight to its journals.
              </p>
            </div>
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row">
              <div className="w-full lg:w-3/4">
                <Worldmap
                  onCountryClick={(country) =>
                    navigate(`/journals?country=${encodeURIComponent(country)}`)
                  }
                />
              </div>
              <div className="w-full lg:w-1/4 lg:pt-16">
                <Stats />
              </div>
            </div>
          </div>
        </section>

        <section id="about">
          <About />
        </section>

        <Testimonials />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
