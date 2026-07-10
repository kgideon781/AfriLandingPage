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
 * Live counts fetched from the backend. The previous version hardcoded
 * eight numbers in a static array (`2004 Journals`, `14753 Articles`, …)
 * which drifted the moment the catalogue was updated. We now fetch all
 * six on mount and count up to whatever the API reports.
 *
 * Two cards from the old layout are gone: "Abstracts" and "Publishers".
 * The backend exposes no dedicated count endpoint for either, and the
 * obvious filter params (`abstract__isnull=false`, `has_abstract=true`)
 * are silently ignored — the same 14 754 comes back regardless. Rather
 * than displaying a made-up number I'd rather show one less card.
 */

interface StatCardConfig {
  key: keyof StatValues;
  icon: React.ReactNode;
  label: string;
  fallback: number;
}

interface StatValues {
  journals: number | null;
  articles: number | null;
  countries: number | null;
  languages: number | null;
  thematicAreas: number | null;
  volumes: number | null;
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

  // Fetch six live counts in parallel. Any single failure just leaves that
  // field null — the Counter will fall back to a safe hardcoded value so a
  // partial outage doesn't blank the whole strip.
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

    // Dedupe list responses by trimmed name — the raw backend data has
    // whitespace duplicates ("Kenya" vs "Kenya ") that would inflate the
    // count if we just used `.length`.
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
      setValues({
        journals: journalsRes?.count ?? null,
        articles: articlesRes?.count ?? null,
        countries: uniqueByTrimmed(countries, "country"),
        languages: uniqueByTrimmed(languages, "language"),
        thematicAreas: uniqueByTrimmed(themes, "thematic_area"),
        volumes: Array.isArray(volumes) ? volumes.length : null,
      });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-4">
      <div className="grid grid-cols-2 gap-3">
        {CARDS.map(({ key, icon, label, fallback }, i) => {
          const value = values[key] ?? fallback;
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
              <Counter endValue={value} />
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

const Counter: React.FC<CounterProps> = ({ endValue }) => {
  const [count, setCount] = useState<number>(0);
  const ref = useRef<HTMLHeadingElement>(null);
  const hasStartedRef = useRef(false);
  const lastEndValueRef = useRef<number>(endValue);

  // If endValue arrives (or updates) after the animation already fired, jump
  // straight to the new number rather than replaying — otherwise every
  // fetch response would restart the animation and the strip would flicker.
  useEffect(() => {
    if (hasStartedRef.current && endValue !== lastEndValueRef.current) {
      lastEndValueRef.current = endValue;
      setCount(endValue);
    }
  }, [endValue]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasStartedRef.current) return;
        hasStartedRef.current = true;
        lastEndValueRef.current = endValue;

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
  }, [endValue]);

  return (
    <h2 ref={ref} className="text-2xl font-bold text-foreground">
      {count.toLocaleString()}
    </h2>
  );
};

export default Stats;
