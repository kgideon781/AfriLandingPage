import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

interface CountryCount {
  country: string | null;
  journal_count: number;
}

/**
 * Consolidate the country-count response — the raw data has trailing
 * whitespace duplicates ("Kenya" vs "Kenya "), so we normalise + merge
 * before ranking.
 */
const normalise = (rows: CountryCount[]): CountryCount[] => {
  const map = new Map<string, number>();
  for (const row of rows) {
    if (!row.country) continue;
    const key = row.country.trim();
    if (!key) continue;
    map.set(key, (map.get(key) || 0) + row.journal_count);
  }
  return Array.from(map.entries())
    .map(([country, journal_count]) => ({ country, journal_count }))
    .sort((a, b) => b.journal_count - a.journal_count);
};

const TopCountries = () => {
  const [countries, setCountries] = useState<CountryCount[] | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/journal_api/api/journals/country-count/`);
        if (!res.ok) return;
        const data: CountryCount[] = await res.json();
        if (!cancelled) setCountries(normalise(data).slice(0, 12));
      } catch {
        // Silent — this is a "nice-to-have" strip, home page still works without it.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!countries?.length) return null;

  return (
    <section className="relative py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="mb-6">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Where the research lives
          </p>
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Top publishing countries
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tap a country to filter the journals catalogue.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {countries.map((c, i) => (
            <motion.button
              key={c.country}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() =>
                navigate(`/journals?country=${encodeURIComponent(c.country!)}`)
              }
              className="group inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-2 text-sm text-foreground transition hover:border-brand/50 hover:bg-brand/10 hover:text-brand"
            >
              <MapPin className="h-3.5 w-3.5 text-brand/70 group-hover:text-brand" />
              <span className="font-medium">{c.country}</span>
              <span className="rounded-full bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground group-hover:bg-brand/20 group-hover:text-brand">
                {c.journal_count.toLocaleString()}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopCountries;
