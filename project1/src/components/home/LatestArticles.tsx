import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText,
  User,
  Calendar,
  Hash,
  ArrowRight,
  Quote,
  ExternalLink,
} from "lucide-react";
import { API_ENDPOINTS } from "@/components/Journals/lib/config";

interface Article {
  id: number;
  title: string;
  authors: string;
  publisher: string | null;
  publication_date: string | null;
  doi: string | null;
  abstract: string | null;
  citation_count: number;
  volume_year: string | null;
  article_type: string | null;
}

interface ApiResponse {
  count: number;
  next: string | null;
  results: Article[];
}

const SkeletonCard = () => (
  <div className="surface-card p-5 animate-pulse">
    <div className="h-4 w-24 bg-muted rounded mb-3" />
    <div className="h-5 w-full bg-muted rounded mb-2" />
    <div className="h-5 w-4/5 bg-muted rounded mb-4" />
    <div className="h-3 w-3/5 bg-muted rounded mb-2" />
    <div className="h-3 w-2/5 bg-muted rounded" />
  </div>
);

const ArticleCard = ({ article }: { article: Article }) => {
  const year = article.volume_year || article.publication_date?.slice(0, 4);
  const cleanAbstract = article.abstract?.trim().replace(/\s+/g, " ").slice(0, 180);

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="surface-card group flex h-full flex-col p-5"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wider text-brand">
        <FileText className="h-3.5 w-3.5" />
        <span>Article</span>
        {year && (
          <>
            <span className="text-muted-foreground/60">•</span>
            <span className="text-muted-foreground">{year}</span>
          </>
        )}
      </div>

      <h3 className="mb-3 text-base font-semibold leading-snug text-foreground line-clamp-3">
        {article.title}
      </h3>

      {cleanAbstract && (
        <p className="mb-4 text-xs text-muted-foreground line-clamp-3">
          {cleanAbstract}
          {article.abstract && article.abstract.length > 180 ? "…" : ""}
        </p>
      )}

      <div className="mt-auto space-y-1.5 text-xs text-muted-foreground">
        {article.authors && (
          <div className="flex items-center gap-1.5 truncate">
            <User className="h-3.5 w-3.5 flex-shrink-0 text-brand/70" />
            <span className="truncate">{article.authors}</span>
          </div>
        )}
        {article.publisher && (
          <div className="flex items-center gap-1.5 truncate">
            <Quote className="h-3.5 w-3.5 flex-shrink-0 text-brand/70" />
            <span className="truncate">{article.publisher}</span>
          </div>
        )}
        {article.doi && (
          <a
            href={`https://doi.org/${article.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 truncate text-brand hover:underline"
          >
            <Hash className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="truncate">{article.doi}</span>
            <ExternalLink className="ml-0.5 h-3 w-3 opacity-60" />
          </a>
        )}
      </div>
    </motion.article>
  );
};

const LatestArticles = () => {
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${API_ENDPOINTS.ARTICLES_SEARCH}?page_size=6`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: ApiResponse = await res.json();
        if (!cancelled) setArticles(data.results || []);
      } catch (e) {
        if (!cancelled) setError((e as Error).message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="articles" className="relative py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Fresh from the repository
            </p>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              Latest Articles
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
              Peer-reviewed research published across African journals — updated
              live from the catalogue.
            </p>
          </div>
          <Link
            to="/articles"
            className="inline-flex items-center gap-2 self-start rounded-full border border-brand/40 bg-brand/10 px-5 py-2.5 text-sm font-medium text-brand transition hover:bg-brand hover:text-brand-foreground"
          >
            Browse all articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive-foreground">
            Couldn't load articles right now ({error}). Try refreshing or head to
            the {" "}
            <Link to="/articles" className="underline">
              full articles page
            </Link>
            .
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {articles === null && !error
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : articles?.map((a) => <ArticleCard key={a.id} article={a} />)}
        </div>
      </div>
    </section>
  );
};

export default LatestArticles;
