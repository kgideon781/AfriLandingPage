"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Hero } from "../components/Journals/hero";
import AdvancedSearchBar from "../components/Journals/advanced-search-bar";
import SubmitJournalDialog from "../components/Journals/submit-journal-dialog";
import AIResearchAssistant from "../components/Journals/ai-research-assistant";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { API_ENDPOINTS } from "@/components/Journals/lib/config";

export default function JournalsPage() {
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [searchParams, setSearchParams] = useState({
    query: "",
    type: "keyword",
  });
  const [totalJournals, setTotalJournals] = useState(2000);

  const [urlSearchParams] = useSearchParams();
  const countryFromURL = urlSearchParams.get("country");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (countryFromURL) {
      setSearchParams({ query: countryFromURL, type: "country" });
    }
  }, [countryFromURL]);

  // Fetch the real total so the hero's "Search 2004 journals" line isn't stale
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${API_ENDPOINTS.JOURNALS_SEARCH}?page_size=1`);
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && typeof data?.count === "number") {
          setTotalJournals(data.count);
        }
      } catch {
        /* nice-to-have */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="min-h-screen overflow-y-auto bg-background text-foreground">
      <Navbar />

      <div className="pt-20">
        <Hero totalJournals={totalJournals} />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-10">
        <AdvancedSearchBar
          initialQuery={searchParams.query}
          searchType={searchParams.type}
          showFilters={false}
          onAISearchClick={() => setShowAIAssistant(true)}
        />

        <SubmitJournalDialog
          open={showSubmitDialog}
          onOpenChange={() => setShowSubmitDialog(!showSubmitDialog)}
        />

        <AIResearchAssistant
          open={showAIAssistant}
          onOpenChange={() => setShowAIAssistant(!showAIAssistant)}
        />
      </div>

      <Footer />
    </main>
  );
}
