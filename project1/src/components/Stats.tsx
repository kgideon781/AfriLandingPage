import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ListOrdered,
  FileText,
  BookMarked,
  Globe,
  Languages,
} from "lucide-react";
import { API_ENDPOINTS } from "@/components/Journals/lib/config";

/**
 * Live counts fetched from the backend. Six cards drive off six
 * endpoints; whichever resolves first is shown first.
 *
 * The previous version seeded each card with a hardcoded fallback
 * (2000, 14000, …) which meant the count-up animation ran to the
 * fallback and *then* snapped to the real number — the user saw
 * `2000 → 2005` on every page load. Fixed here by holding a
 * shimmer skeleton until the fetch actually resolves; the count-up
 * animation only fires once, against the real value. Fallback is
 * used only on genuine fetch failure.
 *
 * Two cards from the old layout are gone: "Abstracts" and "Publishers".
 * The backend exposes no dedicated count endpoint for either, and the
 * obvious filter params (`abstract__isnull=false`, `has_abstract=true`)
 * are silently ignored — the same 14 754 comes back regardless.
 */

interface StatCardConfig {
  key: keyof StatValues;
  icon: React.ReactNode;
  label: string;
  fallback: number;
}

interface StatEntry {
  value: number;
  isReal: boolean;
}

interface StatValues {
  journals: StatEntry | null;
  articles: StatEntry | null;
  countries: StatEntry | null;
  languages: StatEntry | null;
  thematicAreas: StatEntry | null;
  volumes: StatEntry | null;
}

const CARDS: StatCardConfig[] = [
  { key: "journals", icon: <BookOpen />, label: "Journals", fallback: 2000 },
  { key: "articles", icon: <FileText />, label: "Articles", fallback: 14000 },
  { key: "countries", icon: <Globe />, label: "Countries", fallback: 40 },
  { key: "languages", icon: <Languages />, label: "Languages", fallback: 60 },
  { key: "thematicAreas", icon: <BookMarked />, label: "Thematic Areas", fallback: 350 },
  { key: "volumes", icon: <ListOrdered />, label: "Volumes", fallback: 7000 },
];

const Stats: React.FC = () => {
  const [values, setValues] = useState<StatValues>({
    journals: null,
    articles: null,
    countries: null,
    languages: null,
    thematicAreas: null,
    volumes: null,
  });
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());

  // Fade-in observer for the cards themselves
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleItems((prev) => {
          const next = new Set(prev);
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              next.add((entry.target as HTMLElement).dataset.id!);
            }
          });
          return next;
        });
      },
      { threshold: 0.3 },
    );
    document.querySelectorAll(".stats-item").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Fetch six live counts. Any single failure leaves that card in
  // fallback territory (marked isReal=false) so it still shows a
  // sensible number instead of a permanent shimmer.
  useEffect(() => {
    let cancelled = false;

    const safeFetch = async <T,>(url: string): Promise<T | null> => {
      try {
        const res = await fetch(url);
        if (!res.ok) return null;
        return (await res.json()) as T;
      } catch {
        return null;
      }
    };

    const uniqueByTrimmed = (
      rows: Array<Record<string, unknown>> | null,
      field: string,
    ): number | null => {
      if (!Array.isArray(rows)) return null;
      const seen = new Set<string>();
      for (const row of rows) {
        const raw = row?.[field];
        if (typeof raw !== "string") continue;
        const key = raw.trim();
        if (key) seen.add(key);
      }
      return seen.size;
    };

    const toEntry = (
      real: number | null | undefined,
      fallback: number,
    ): StatEntry =>
      typeof real === "number"
        ? { value: real, isReal: true }
        : { value: fallback, isReal: false };

    (async () => {
      const [journalsRes, articlesRes, countries, languages, themes, volumes] =
        await Promise.all([
          safeFetch<{ count: number }>(`${API_ENDPOINTS.JOURNALS_SEARCH}?page_size=1`),
          safeFetch<{ count: number }>(`${API_ENDPOINTS.ARTICLES_SEARCH}?page_size=1`),
          safeFetch<Array<Record<string, unknown>>>(`/journal_api/api/country/`),
          safeFetch<Array<Record<string, unknown>>>(`/journal_api/api/languages/`),
          safeFetch<Array<Record<string, unknown>>>(`/journal_api/api/thematic/`),
          safeFetch<{ id: number }[]>(`/journal_api/api/volume/`),
        ]);

      if (cancelled) return;

      const byKey: Record<keyof StatValues, number> = {
        journals: 2000,
        articles: 14000,
        countries: 40,
        languages: 60,
        thematicAreas: 350,
        volumes: 7000,
      };
      for (const card of CARDS) byKey[card.key] = card.fallback;

      setValues({
        journals: toEntry(journalsRes?.count, byKey.journals),
        articles: toEntry(articlesRes?.count, byKey.articles),
        countries: toEntry(uniqueByTrimmed(countries, "country"), byKey.countries),
        languages: toEntry(uniqueByTrimmed(languages, "language"), byKey.languages),
        thematicAreas: toEntry(uniqueByTrimmed(themes, "thematic_area"), byKey.thematicAreas),
        volumes: toEntry(
          Array.isArray(volumes) ? volumes.length : null,
          byKey.volumes,
        ),
      });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-4">
      <div className="grid grid-cols-2 gap-3">
        {CARDS.map(({ key, icon, label }, i) => {
          const entry = values[key];
          const id = String(i + 1);
          return (
            <div
              key={key}
              data-id={id}
              className={`stats-item surface-card flex h-[120px] w-full flex-col items-center justify-center p-4 transform transition-all duration-500 ease-in-out ${
                visibleItems.has(id) ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            >
              <div className="text-brand mb-1">{icon}</div>
              {entry === null ? (
                <div className="mb-1 h-8 w-16 animate-pulse rounded bg-muted" />
              ) : (
                <Counter endValue={entry.value} />
              )}
              <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                {label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

interface CounterProps {
  endValue: number;
}

/**
 * Counts up to `endValue` once, when it first scrolls into view. Ignores
 * subsequent endValue changes (won't re-animate) — but this component is
 * unmounted-and-remounted by the parent when the fetch resolves (because
 * the previous state was a shimmer div, not a Counter), so the animation
 * runs exactly once against the real value.
 */
const Counter: React.FC<CounterProps> = ({ endValue }) => {
  const [count, setCount] = useState<number>(0);
  const ref = useRef<HTMLHeadingElement>(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasStartedRef.current) return;
        hasStartedRef.current = true;

        const duration = 1000;
        const stepTime = 16;
        const steps = Math.ceil(duration / stepTime);
        const increment = endValue / steps;
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= endValue) {
            clearInterval(timer);
            setCount(endValue);
          } else {
            setCount(Math.ceil(current));
          }
        }, stepTime);

        observer.unobserve(el);
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => observer.disconnect();
    // Intentionally do not re-run on endValue change — the parent already
    // remounts us on real-data arrival, so the initial endValue is always
    // the correct target.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <h2 ref={ref} className="text-2xl font-bold text-foreground">
      {count.toLocaleString()}
    </h2>
  );
};

export default Stats;
