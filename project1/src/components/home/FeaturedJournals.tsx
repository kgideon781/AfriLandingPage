import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen,
  Globe2,
  Tag,
  ArrowRight,
  Building2,
  BadgeCheck,
  ExternalLink,
} from "lucide-react";
import { API_ENDPOINTS } from "@/components/Journals/lib/config";

interface Journal {
  id: number;
  journal_title: string;
  publishers_name: string | null;
  summary: string | null;
  link: string | null;
  language: { language: string } | null;
  platform: { platform: string } | null;
  country: { country: string } | null;
  thematic_area: { thematic_area: string } | null;
  open_access_journal: boolean;
  google_scholar_index: boolean;
  listed_in_doaj: boolean;
}

interface ApiResponse {
  count: number;
  results: Journal[];
}

const SkeletonCard = () => (
  <div className="surface-card p-5 animate-pulse">
    <div className="mb-3 h-8 w-8 rounded-lg bg-muted" />
    <div className="h-5 w-5/6 bg-muted rounded mb-2" />
    <div className="h-5 w-3/5 bg-muted rounded mb-4" />
    <div className="h-3 w-2/3 bg-muted rounded mb-2" />
    <div className="h-3 w-1/2 bg-muted rounded" />
  </div>
);

const JournalCard = ({ journal }: { journal: Journal }) => {
  const summary = journal.summary?.trim().replace(/\s+/g, " ");
  const firstLink = journal.link?.split(",")[0]?.trim();

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="surface-card group flex h-full flex-col p-5"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand">
          <BookOpen className="h-5 w-5" />
        </div>
        <div className="flex flex-wrap justify-end gap-1.5">
          {journal.open_access_journal && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
              <BadgeCheck className="h-3 w-3" />
              Open Access
            </span>
          )}
          {journal.google_scholar_index && (
            <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[10px] font-medium text-brand">
              GS Indexed
            </span>
          )}
        </div>
      </div>

      <h3 className="mb-2 text-base font-semibold leading-snug text-foreground line-clamp-2">
        {journal.journal_title}
      </h3>

      {summary && (
        <p className="mb-4 text-xs text-muted-foreground line-clamp-3">
          {summary}
        </p>
      )}

      <div className="mt-auto space-y-1.5 text-xs text-muted-foreground">
        {journal.country?.country && (
          <div className="flex items-center gap-1.5">
            <Globe2 className="h-3.5 w-3.5 flex-shrink-0 text-brand/70" />
            <span className="truncate">{journal.country.country}</span>
          </div>
        )}
        {journal.thematic_area?.thematic_area && (
          <div className="flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5 flex-shrink-0 text-brand/70" />
            <span className="truncate">{journal.thematic_area.thematic_area}</span>
          </div>
        )}
        {journal.publishers_name && (
          <div className="flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 flex-shrink-0 text-brand/70" />
            <span className="truncate italic">{journal.publishers_name}</span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3">
        <Link
          to="/journals"
          className="text-xs font-medium text-brand hover:underline"
        >
          More like this →
        </Link>
        {firstLink && (
          <a
            href={firstLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-brand"
          >
            Visit
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </motion.article>
  );
};

const FeaturedJournals = () => {
  const [journals, setJournals] = useState<Journal[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // Prefer open-access + Google Scholar-indexed journals for the home
        // showcase — they're the ones most usable to a first-time visitor.
        const res = await fetch(
          `${API_ENDPOINTS.JOURNALS_SEARCH}?open_access_journal=true&indexed_on_google_scholar=true&page_size=6`,
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: ApiResponse = await res.json();
        // Fallback to plain search if the filter combo returned nothing.
        if (!data.results?.length) {
          const alt = await fetch(`${API_ENDPOINTS.JOURNALS_SEARCH}?page_size=6`);
          const altData: ApiResponse = await alt.json();
          if (!cancelled) setJournals(altData.results || []);
        } else if (!cancelled) {
          setJournals(data.results);
        }
      } catch (e) {
        if (!cancelled) setError((e as Error).message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="journals" className="relative py-20">
      {/* Subtle brand-tinted background band */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand/[0.02] via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-16">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Curated for discovery
            </p>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              Featured Journals
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
              A handpicked slice of Africa's open, indexed scholarly journals —
              spanning medicine, agriculture, humanities and beyond.
            </p>
          </div>
          <Link
            to="/journals"
            className="inline-flex items-center gap-2 self-start rounded-full border border-brand/40 bg-brand/10 px-5 py-2.5 text-sm font-medium text-brand transition hover:bg-brand hover:text-brand-foreground"
          >
            Browse all journals
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive-foreground">
            Couldn't load journals right now ({error}). {" "}
            <Link to="/journals" className="underline">
              Try the journals page directly
            </Link>
            .
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {journals === null && !error
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : journals?.map((j) => <JournalCard key={j.id} journal={j} />)}
        </div>
      </div>
    </section>
  );
};

export default FeaturedJournals;
