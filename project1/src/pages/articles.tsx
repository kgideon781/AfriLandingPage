import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
  Search,
  Filter,
  RefreshCw,
  Link as LinkIcon,
  Globe,
  Lightbulb,
  PlusCircle,
  X,
  ChevronDown,
  FileText,
  User,
  Hash,
  Languages,
  Calendar,
  Download,
  ExternalLink,
  Loader2,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { fetchRelatedResearch } from "@/components/lib/api";
import { API_ENDPOINTS } from "@/components/Journals/lib/config";

interface Article {
  id: number;
  title: string;
  abstract: string | null;
  authors: string;
  keywords?: string | null;
  doi: string | null;
  citation_count: number;
  publication_date: string | null;
  volume_year: string | null;
  publisher: string | null;
  article_type: string | null;
  pdf?: string | null;
}

interface ApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
}

const AFRICAN_COUNTRIES = [
  "Algeria", "Angola", "Benin", "Botswana", "Burkina Faso", "Burundi", "Cabo Verde",
  "Cameroon", "Central African Republic", "Chad", "Comoros", "Congo", "Côte d'Ivoire",
  "Djibouti", "Egypt", "Equatorial Guinea", "Eritrea", "Eswatini", "Ethiopia", "Gabon",
  "Gambia", "Ghana", "Guinea", "Guinea-Bissau", "Kenya", "Lesotho", "Liberia", "Libya",
  "Madagascar", "Malawi", "Mali", "Mauritania", "Mauritius", "Morocco", "Mozambique",
  "Namibia", "Niger", "Nigeria", "Rwanda", "Sao Tome and Principe", "Senegal", "Seychelles",
  "Sierra Leone", "Somalia", "South Africa", "South Sudan", "Sudan", "Tanzania", "Togo",
  "Tunisia", "Uganda", "Zambia", "Zimbabwe",
];

const THEMATIC_AREAS = [
  "Agriculture", "Anthropology", "Archaeology", "Architecture", "Art", "Biology",
  "Business", "Chemistry", "Communication", "Computer Science", "Economics", "Education",
  "Engineering", "Environmental Science", "Geography", "Geology", "Health Sciences",
  "History", "Law", "Linguistics", "Literature", "Mathematics", "Medicine", "Music",
  "Philosophy", "Physics", "Political Science", "Psychology", "Religion", "Sociology",
];

const LANGUAGE_OPTIONS = [
  "English", "French", "Portuguese", "Swahili", "Arabic", "Amharic", "Zulu",
  "Yoruba", "Hausa", "Igbo", "Afrikaans",
];

function ArticlesPage() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [selectedThematicAreas, setSelectedThematicAreas] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [countrySearch, setCountrySearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [expandedArticleId, setExpandedArticleId] = useState<number | null>(null);
  const [relatedResearchMarkdown, setRelatedResearchMarkdown] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [relatedLoading, setRelatedLoading] = useState(false);

  const fetchArticles = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const queryParams = new URLSearchParams();
      queryParams.append("page", page.toString());
      queryParams.append("page_size", pageSize.toString());
      const filterTerms = [
        ...selectedLanguages,
        ...selectedCountries,
        ...selectedThematicAreas,
      ];
      const combined = [searchQuery, ...filterTerms].filter(Boolean).join(" ");
      if (combined.trim()) queryParams.append("query", combined.trim());

      const response = await axios.get<ApiResponse>(
        `${API_ENDPOINTS.ARTICLES_SEARCH}?${queryParams.toString()}`,
      );
      setArticles(response.data.results || []);
      setData(response.data);
    } catch (err) {
      setError("Failed to load articles. Please try again in a moment.");
      console.error("Error fetching articles:", err);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, page, pageSize, selectedCountries, selectedThematicAreas, selectedLanguages]);

  useEffect(() => {
    const delay = setTimeout(fetchArticles, 400);
    return () => clearTimeout(delay);
  }, [fetchArticles]);

  const handleRelatedResearch = async (title: string, description: string) => {
    setShowModal(true);
    setRelatedLoading(true);
    setRelatedResearchMarkdown(null);
    try {
      const response = await fetchRelatedResearch(
        `title:${title} description:${description}`,
      );
      setRelatedResearchMarkdown(response);
    } catch (e) {
      setRelatedResearchMarkdown(
        "Sorry — couldn't fetch related research just now.",
      );
    } finally {
      setRelatedLoading(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setRelatedResearchMarkdown(null);
  };

  const toggleArticleExpansion = (id: number) => {
    setExpandedArticleId(expandedArticleId === id ? null : id);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCountries([]);
    setSelectedThematicAreas([]);
    setSelectedLanguages([]);
    setPage(1);
  };

  const totalPages = data?.count ? Math.ceil(data.count / pageSize) : 1;
  const activeFilterCount =
    selectedCountries.length + selectedThematicAreas.length + selectedLanguages.length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-10">
        <header className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Repository
          </p>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">
            African Articles
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
            Search {data?.count?.toLocaleString() || "thousands of"} peer-reviewed
            articles from across the continent — by title, keyword, discipline
            or country.
          </p>
        </header>

        <div className="surface-card mb-6 p-5">
          <div className="relative flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by keyword, title, author, discipline…"
                className="w-full rounded-lg border border-border/60 bg-background/60 py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand/50 focus:outline-none focus:ring-2 focus:ring-brand/30"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
              />
            </div>
            <div className="flex gap-2">
              <button
                className="inline-flex items-center gap-2 rounded-lg border border-border/60 bg-card/60 px-4 py-3 text-sm text-foreground hover:border-brand/40 hover:bg-brand/10 hover:text-brand"
                onClick={() => setShowFilterModal(true)}
              >
                <Filter className="h-4 w-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="ml-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand px-1.5 text-xs font-semibold text-brand-foreground">
                    {activeFilterCount}
                  </span>
                )}
              </button>
              <button
                className="inline-flex items-center gap-2 rounded-lg border border-border/60 bg-card/60 px-4 py-3 text-sm text-foreground hover:border-brand/40 hover:text-brand"
                onClick={handleClearFilters}
              >
                <RefreshCw className="h-4 w-4" />
                Reset
              </button>
            </div>
          </div>

          {activeFilterCount > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedCountries.map((country) => (
                <FilterChip
                  key={country}
                  label={country}
                  onRemove={() =>
                    setSelectedCountries(selectedCountries.filter((c) => c !== country))
                  }
                />
              ))}
              {selectedThematicAreas.map((area) => (
                <FilterChip
                  key={area}
                  label={area}
                  onRemove={() =>
                    setSelectedThematicAreas(selectedThematicAreas.filter((a) => a !== area))
                  }
                />
              ))}
              {selectedLanguages.map((lang) => (
                <FilterChip
                  key={lang}
                  label={lang}
                  onRemove={() =>
                    setSelectedLanguages(selectedLanguages.filter((l) => l !== lang))
                  }
                />
              ))}
            </div>
          )}
        </div>

        {showFilterModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <div className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-xl border border-border/60 bg-card shadow-2xl">
              <div className="flex items-center justify-between border-b border-border/60 px-6 py-4">
                <h2 className="text-lg font-semibold text-foreground">
                  Advanced Filters
                </h2>
                <button
                  className="rounded-full p-2 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  onClick={() => setShowFilterModal(false)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="max-h-[70vh] overflow-y-auto p-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  <FilterGroup
                    icon={<Globe className="h-4 w-4 text-brand" />}
                    title="Countries"
                  >
                    <input
                      type="text"
                      placeholder="Search countries…"
                      className="mb-3 w-full rounded-lg border border-border/60 bg-background/60 p-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand/50 focus:outline-none"
                      value={countrySearch}
                      onChange={(e) => setCountrySearch(e.target.value)}
                    />
                    <div className="max-h-56 space-y-1 overflow-y-auto pr-2">
                      {AFRICAN_COUNTRIES.filter((c) =>
                        c.toLowerCase().includes(countrySearch.toLowerCase()),
                      ).map((country) => (
                        <CheckboxRow
                          key={country}
                          checked={selectedCountries.includes(country)}
                          label={country}
                          onChange={() =>
                            setSelectedCountries((prev) =>
                              prev.includes(country)
                                ? prev.filter((c) => c !== country)
                                : [...prev, country],
                            )
                          }
                        />
                      ))}
                    </div>
                  </FilterGroup>

                  <FilterGroup
                    icon={<FileText className="h-4 w-4 text-brand" />}
                    title="Thematic Areas"
                  >
                    <div className="max-h-64 space-y-1 overflow-y-auto pr-2">
                      {THEMATIC_AREAS.map((area) => (
                        <CheckboxRow
                          key={area}
                          checked={selectedThematicAreas.includes(area)}
                          label={area}
                          onChange={() =>
                            setSelectedThematicAreas((prev) =>
                              prev.includes(area)
                                ? prev.filter((a) => a !== area)
                                : [...prev, area],
                            )
                          }
                        />
                      ))}
                    </div>
                  </FilterGroup>

                  <FilterGroup
                    icon={<Languages className="h-4 w-4 text-brand" />}
                    title="Languages"
                  >
                    <div className="max-h-64 space-y-1 overflow-y-auto pr-2">
                      {LANGUAGE_OPTIONS.map((lang) => (
                        <CheckboxRow
                          key={lang}
                          checked={selectedLanguages.includes(lang)}
                          label={lang}
                          onChange={() =>
                            setSelectedLanguages((prev) =>
                              prev.includes(lang)
                                ? prev.filter((l) => l !== lang)
                                : [...prev, lang],
                            )
                          }
                        />
                      ))}
                    </div>
                  </FilterGroup>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border/60 bg-background/40 px-6 py-4">
                <span className="text-sm text-muted-foreground">
                  {activeFilterCount} active filter
                  {activeFilterCount === 1 ? "" : "s"}
                </span>
                <div className="flex gap-2">
                  <button
                    className="rounded-lg border border-border/60 px-4 py-2 text-sm text-foreground hover:bg-muted/40"
                    onClick={handleClearFilters}
                  >
                    Clear all
                  </button>
                  <button
                    className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground hover:bg-brand/90"
                    onClick={() => setShowFilterModal(false)}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mb-4 flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
          <h2 className="text-lg font-semibold text-foreground">
            {loading
              ? "Searching…"
              : `${data?.count?.toLocaleString() || 0} article${
                  data?.count === 1 ? "" : "s"
                } found`}
          </h2>
          <button
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground hover:bg-brand/90"
            onClick={() =>
              window.open(
                "https://dashboard.afrikajournals.org/",
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            <PlusCircle className="h-4 w-4" />
            Submit article
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive-foreground">
            {error}
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="surface-card animate-pulse p-6">
                <div className="mb-3 h-5 w-3/4 bg-muted rounded" />
                <div className="mb-2 h-3 w-full bg-muted rounded" />
                <div className="h-3 w-4/5 bg-muted rounded" />
              </div>
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="surface-card p-12 text-center">
            <FileText className="mx-auto mb-3 h-10 w-10 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              No articles found matching your criteria.
            </p>
            <button
              className="mt-4 text-sm font-medium text-brand hover:underline"
              onClick={handleClearFilters}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {articles.map((article) => (
              <ArticleRow
                key={article.id}
                article={article}
                expanded={expandedArticleId === article.id}
                onToggle={() => toggleArticleExpansion(article.id)}
                onRelated={() =>
                  handleRelatedResearch(article.title, article.abstract || "")
                }
              />
            ))}
          </div>
        )}

        {!loading && articles.length > 0 && (
          <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <label htmlFor="pageSize">Results per page:</label>
              <select
                id="pageSize"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className="rounded-lg border border-border/60 bg-card/60 px-2 py-1 text-foreground focus:border-brand/50 focus:outline-none"
              >
                {[10, 20, 50, 100].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-lg border border-border/60 bg-card/60 px-4 py-2 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-40 hover:border-brand/40 hover:text-brand"
              >
                Previous
              </button>
              <span className="px-2 text-sm text-muted-foreground">
                Page <strong className="text-foreground">{page}</strong> of{" "}
                {totalPages}
              </span>
              <button
                disabled={!data?.next}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-border/60 bg-card/60 px-4 py-2 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-40 hover:border-brand/40 hover:text-brand"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border/60 px-6 py-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-brand" />
                <h2 className="text-lg font-semibold text-foreground">
                  Related Research
                </h2>
              </div>
              <button
                onClick={closeModal}
                className="rounded-full p-2 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 text-sm text-foreground">
              {relatedLoading ? (
                <div className="flex items-center justify-center gap-2 py-12 text-muted-foreground">
                  <Loader2 className="h-5 w-5 animate-spin text-brand" />
                  Searching for related research…
                </div>
              ) : relatedResearchMarkdown ? (
                <div className="prose prose-invert max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-brand prose-strong:text-foreground">
                  <ReactMarkdown>{relatedResearchMarkdown}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-muted-foreground">
                  No related research found.
                </p>
              )}
            </div>
            <div className="flex justify-end border-t border-border/60 bg-background/40 px-6 py-4">
              <button
                onClick={closeModal}
                className="rounded-lg border border-border/60 px-4 py-2 text-sm text-foreground hover:bg-muted/40"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

const FilterChip = ({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
    {label}
    <button
      className="rounded-full hover:bg-brand/20"
      onClick={onRemove}
      aria-label={`Remove ${label}`}
    >
      <X className="h-3 w-3" />
    </button>
  </span>
);

const FilterGroup = ({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-lg border border-border/60 bg-background/40 p-4">
    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
      {icon}
      {title}
    </h3>
    {children}
  </div>
);

const CheckboxRow = ({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: () => void;
}) => (
  <label className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm text-foreground/85 hover:bg-brand/5">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 rounded border-border/60 bg-background text-brand focus:ring-brand/40"
    />
    <span>{label}</span>
  </label>
);

const ArticleRow = ({
  article,
  expanded,
  onToggle,
  onRelated,
}: {
  article: Article;
  expanded: boolean;
  onToggle: () => void;
  onRelated: () => void;
}) => {
  const keywords = article.keywords
    ?.split(",")
    .map((k) => k.trim())
    .filter(Boolean);
  const year =
    article.volume_year || article.publication_date?.slice(0, 4) || "";

  return (
    <article className="surface-card overflow-hidden">
      <button
        className="w-full cursor-pointer p-5 text-left"
        onClick={onToggle}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className="mb-2 text-base font-semibold leading-snug text-foreground md:text-lg">
              {article.title}
            </h3>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              {article.authors && (
                <span className="flex items-center gap-1.5 truncate">
                  <User className="h-3.5 w-3.5 text-brand/70" />
                  <span className="line-clamp-1">{article.authors}</span>
                </span>
              )}
              {year && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-brand/70" />
                  {year}
                </span>
              )}
              {article.publisher && (
                <span className="hidden items-center gap-1.5 md:flex">
                  <FileText className="h-3.5 w-3.5 text-brand/70" />
                  <span className="line-clamp-1 max-w-[280px]">
                    {article.publisher}
                  </span>
                </span>
              )}
              {article.citation_count > 0 && (
                <span className="flex items-center gap-1.5">
                  <LinkIcon className="h-3.5 w-3.5 text-brand/70" />
                  {article.citation_count} citation
                  {article.citation_count === 1 ? "" : "s"}
                </span>
              )}
            </div>
            {keywords && keywords.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {keywords.slice(0, 6).map((k, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-brand/20 bg-brand/5 px-2 py-0.5 text-[10px] font-medium text-brand/90"
                  >
                    {k}
                  </span>
                ))}
              </div>
            )}
          </div>
          <ChevronDown
            className={`mt-1 h-5 w-5 flex-shrink-0 text-brand transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {expanded && (
        <div className="border-t border-border/60 bg-background/40 p-5">
          {article.abstract ? (
            <>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand">
                Abstract
              </h4>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                {article.abstract}
              </p>
            </>
          ) : (
            <p className="mb-5 text-sm italic text-muted-foreground">
              No abstract available for this article.
            </p>
          )}

          <div className="grid grid-cols-1 gap-3 border-t border-border/60 pt-4 text-xs text-muted-foreground md:grid-cols-2">
            {article.doi && (
              <a
                href={`https://doi.org/${article.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-brand hover:underline"
              >
                <Hash className="h-4 w-4" />
                <span className="truncate">DOI: {article.doi}</span>
                <ExternalLink className="ml-auto h-3 w-3 opacity-60" />
              </a>
            )}
            {article.article_type && (
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-brand/70" />
                {article.article_type}
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4">
            <div className="flex flex-wrap gap-2">
              {article.doi && (
                <a
                  href={`https://doi.org/${article.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/60 px-3 py-2 text-xs text-foreground hover:border-brand/40 hover:text-brand"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open at publisher
                </a>
              )}
              {article.pdf && (
                <a
                  href={article.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/60 px-3 py-2 text-xs text-foreground hover:border-brand/40 hover:text-brand"
                >
                  <Download className="h-3.5 w-3.5" />
                  PDF
                </a>
              )}
            </div>
            <button
              onClick={onRelated}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-xs font-semibold text-brand-foreground hover:bg-brand/90"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              Related research
            </button>
          </div>
        </div>
      )}
    </article>
  );
};

export default ArticlesPage;
