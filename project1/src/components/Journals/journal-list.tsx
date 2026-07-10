"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  BookOpen,
  FileText,
  ChevronLeft,
  ChevronRight,
  Quote,
  ExternalLink,
} from "lucide-react";
import JournalDetailsDialog from "@/components/Journals/journal-details-dialog";
import CitationsDialog from "@/components/Journals/citations-dialog";
import AISearchRanking from "@/components/Journals/ai-features/ai-search-ranking";
import AISummarization from "@/components/Journals/ai-features/ai-summarization";
import CitationPrediction from "@/components/Journals/ai-features/citation-prediction";
import { Journal } from "@/data/journalData";
import { BASE_URL, API_ENDPOINTS } from "@/components/Journals/lib/config";
interface JournalListProps {
  journals: Journal[];
  itemsPerPage?: number;
}

export default function JournalList({
  journals,
  itemsPerPage = 10,
}: JournalListProps) {
  const [selectedJournal, setSelectedJournal] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showCitations, setShowCitations] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeSections, setActiveSections] = useState<
    Record<number, "details" | "volumes" | "citations">
  >({});
  const [journalVolumes, setJournalVolumes] = useState<Record<string, any>>({});
  const [loadingVolumes, setLoadingVolumes] = useState<Record<number, boolean>>(
    {},
  );
  // Pagination logic
  const totalJournals = journals?.length || 0;
  const totalPages = Math.ceil(totalJournals / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalJournals);
  const currentJournals = journals?.slice(startIndex, endIndex) || [];
  const [expandedSummaries, setExpandedSummaries] = useState<
    Record<number, boolean>
  >({});

  const toggleSummary = (id: number) => {
    setExpandedSummaries((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleViewDetails = (journal: any) => {
    setSelectedJournal(journal);
    setShowDetails(true);
  };

  const handleViewCitations = (journal: any) => {
    setSelectedJournal(journal);
    setShowCitations(true);
  };

  // Fetch volumes from API
  // const fetchJournalVolumes = async (journalId: number) => {
  //   if (journalVolumes[journalId]) return; // Already loaded
  //   setLoadingVolumes((prev) => ({ ...prev, [journalId]: true }));
  //   try {
  //     const res = await fetch(
  //       `http://localhost:8000/journal_api/api/journal_volumes/${journalId}/`,
  //     );
  //     if (!res.ok) throw new Error("Failed to fetch volumes");
  //     const data = await res.json();
  //     setJournalVolumes((prev) => ({ ...prev, [journalId]: data }));
  //   } catch (error) {
  //     console.error(error);
  //   } finally {
  //     setLoadingVolumes((prev) => ({ ...prev, [journalId]: false }));
  //   }
  // };
  const fetchJournalVolumes = async (journalId: number) => {
    if (journalVolumes[journalId]) return;
    setLoadingVolumes((prev) => ({ ...prev, [journalId]: true }));
    try {
      const res = await fetch(
        `${BASE_URL}/journal_api/api/journal_volumes/${journalId}/`,
      );
      if (!res.ok) throw new Error("Failed to fetch volumes");
      const data = await res.json();
      // Use fallback to empty object if data is null
      setJournalVolumes((prev) => ({ ...prev, [journalId]: data || {} }));
    } catch (error) {
      console.error(error);
      // Set to empty object on error so the "Empty" UI displays
      setJournalVolumes((prev) => ({ ...prev, [journalId]: {} }));
    } finally {
      setLoadingVolumes((prev) => ({ ...prev, [journalId]: false }));
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top of journal list
    document
      .getElementById("journal-list-top")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  if (!journals || journals.length === 0) {
    return (
      <div className="text-center py-20">
        <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-xl font-medium mb-2">No journals found</h3>
        <p className="text-muted-foreground">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 mt-8" id="journal-list-top">
      {/* Journal Cards - Full Width */}
      <div className="space-y-4">
        {currentJournals.map((journal) => {
          const activeSection = activeSections[journal.id] || "details";
          // Generate a relevance score for AI search ranking (in a real app, this would come from the API)
          // const relevanceScore = journal.isAIRecommended
          //   ? Math.floor(Math.random() * 10) + 90
          //   : // 90-99 for AI recommended
          //     Math.floor(Math.random() * 30) + 70; // 70-99 for others

          return (
            <Card
              key={journal.id}
              className="w-full bg-card/70 border-border/60 backdrop-blur-sm hover:border-brand/40 hover:shadow-lg transition-all"
            >
              <CardHeader className="pb-2">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <CardTitle className="text-xl font-semibold">
                    {journal.journal_title}
                  </CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <AISearchRanking relevanceScore={98} />
                    {/* {journal.isAIRecommended && ( */}
                    <Badge
                      variant="outline"
                      className="flex items-center gap-1"
                    >
                      <Sparkles className="h-3 w-3 text-yellow-500" />
                      AI Recommended
                    </Badge>
                    {/* )} */}
                    {journal.google_scholar_index && (
                      <Badge variant="secondary" className="text-xs">
                        Google Index
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pb-2">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-3">
                    {/* {activeSection === "details" && (
                      <>
                        <p className="text-muted-foreground">
                          {journal.summary}
                        </p>
                        <a
                          href={journal.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-blue-500 py-4 gap-2 text-sm"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Visit Journal Website
                        </a>
                        <AISummarization
                          journalId={journal.id}
                          description={journal.summary}
                        />
                      </>
                    )} */}
                    {activeSection === "details" && (
                      <>
                        <div className="text-muted-foreground text-sm leading-relaxed">
                          <p>
                            {expandedSummaries[journal.id] ||
                            journal.summary.length <= 180
                              ? journal.summary
                              : `${journal.summary.substring(0, 180)}...`}

                            {journal.summary.length > 180 && (
                              <button
                                onClick={() => toggleSummary(journal.id)}
                                className="ml-2 text-primary font-medium hover:underline focus:outline-none"
                              >
                                {expandedSummaries[journal.id]
                                  ? "Read Less"
                                  : "Read More"}
                              </button>
                            )}
                          </p>
                        </div>

                        {/* <a
                          href={journal.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-blue-500 py-3 gap-2 text-sm w-fit hover:underline"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Visit Journal Website
                        </a>
                        <h1>Country : {journal.country.country}</h1>
                        <h1>Thematic Area : {journal.thematic_area.thematic_area}</h1>
                        <h1>Platform : {journal.platform.platform}</h1>
                        <h1>Publisher : {journal.publishers_name}</h1>
                        <AISummarization
                          journalId={journal.id}
                          description={journal.summary}
                        /> */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 py-4 border-y border-gray-100 mt-4">
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground w-28">Country</span>
        <span className="text-sm font-medium text-foreground">{journal.country?.country || "Not Specified"}</span>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground w-28">Thematic Area</span>
        <Badge variant="secondary" className="font-medium">
          {journal.thematic_area?.thematic_area || "Not Specified"}
        </Badge>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground w-28">Platform</span>
        <span className="text-sm text-foreground">{journal.platform?.platform || "Not Specified"}</span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground w-28">Publisher</span>
        <span className="text-sm text-foreground italic">{journal?.publishers_name || "Not Specified"}</span>
      </div>
    </div>

    {/* Action Links */}
    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
      <a
        // href={journal.link}
        href={journal.link?.split(",")[0].trim()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors group"
      >
        <div className="p-2 rounded-full bg-blue-50 group-hover:bg-blue-100">
          <ExternalLink className="h-4 w-4" />
        </div>
        Visit Journal Website
      </a>

      {/* <AISummarization
        journalId={journal.id}
        description={journal.summary}
      /> */}
    </div>
                      </>
                    )}

                    {activeSection === "volumes" && (
                      <div className="space-y-4">
                        {loadingVolumes[journal.id] ? (
                          <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mb-2"></div>
                            <p className="text-sm">Loading volumes...</p>
                          </div>
                        ) : !journalVolumes[journal.id] ||
                          Object.keys(journalVolumes[journal.id]).length ===
                            0 ? (
                          /* --- EMPTY STATE UI --- */
                          <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-border/60 rounded-lg bg-background/40">
                            <div className="bg-card/70 p-3 rounded-full shadow-sm mb-3 border border-border/60">
                              <FileText className="h-8 w-8 text-muted-foreground/40" />
                            </div>
                            <h3 className="font-medium text-gray-900">
                              No Volumes Found
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1">
                              This journal hasn't published any archive volumes
                              yet.
                            </p>
                          </div>
                        ) : (
                          /* --- VOLUMES LIST --- */
                          Object.entries(journalVolumes[journal.id]).map(
                            ([volumeName, volume]: [string, any]) => (
                              <div
                                key={volumeName}
                                className="border border-border/60 rounded-lg p-4 bg-background/40"
                              >
                                <h3 className="font-semibold text-gray-900">
                                  {volumeName} ({volume.year})
                                </h3>
                                <p className="text-sm text-muted-foreground mb-2">
                                  Issue {volume.issue_number}
                                </p>
                                <ul className="space-y-2 border-t pt-2 mt-2">
                                  {volume.articles.map((article: any) => (
                                    <li
                                      key={article.id}
                                      className="text-sm flex flex-col gap-0.5"
                                    >
                                      <a
                                        href={article.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline font-medium flex items-center gap-1"
                                      >
                                        {article.title}
                                        <ExternalLink className="h-3 w-3" />
                                      </a>
                                      <span className="text-muted-foreground text-xs">
                                        {article.authors} |{" "}
                                        {article.publication_date}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ),
                          )
                        )}
                      </div>
                    )}

                    {activeSection === "citations" && (
                      <div>
                        <h3 className="font-semibold mb-2">Citations</h3>
                        <p className="text-muted-foreground">
                          Citation info for this journal.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex flex-row md:flex-col flex-warp  gap-2">
                      <Button
                        className="w-full"
                        variant={
                          activeSection === "details" ? "default" : "outline"
                        }
                        onClick={() =>
                          setActiveSections((prev) => ({
                            ...prev,
                            [journal.id]: "details",
                          }))
                        }
                      >
                        <BookOpen className="h-4 w-4 mr-2" />
                        <span className="max-[450px]:hidden inline">
                          Details
                        </span>
                      </Button>
                      <Button
                        className="w-full"
                        variant={
                          activeSection === "volumes" ? "default" : "outline"
                        }
                        onClick={() => {
                          setActiveSections((prev) => ({
                            ...prev,
                            [journal.id]: "volumes",
                          }));
                          // Start fetching as soon as the user clicks the tab
                          fetchJournalVolumes(journal.id);
                        }}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        <span className="max-[450px]:hidden inline">
                          Volumes
                        </span>
                      </Button>

                      <Button
                        className="w-full"
                        variant={
                          activeSection === "citations" ? "default" : "outline"
                        }
                        onClick={() =>
                          setActiveSections((prev) => ({
                            ...prev,
                            [journal.id]: "citations",
                          }))
                        }
                      >
                        <Quote className="h-4 w-4 mr-2" />
                        <span className="max-[450px]:hidden inline">
                          Citations
                        </span>
                      </Button>
                    </div>

                    {/* Citation Prediction - "You may also like" */}
                    {/* <CitationPrediction journalId={journal.id} /> */}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Simplified Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t pt-4 mt-6">
          <div className="text-sm text-muted-foreground">
            Showing <span className="font-medium">{startIndex + 1}</span> to{" "}
            <span className="font-medium">{endIndex}</span> of{" "}
            <span className="font-medium">{totalJournals}</span> journals
          </div>

          <div className="flex items-center space-x-2 bg-card/70 p-2 rounded-md border border-border/60">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="border border-gray-300"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>

            {[1, 2].map((page) => {
              if (page <= Math.max(totalPages, 3)) {
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    className="w-8 h-8 p-0 border border-gray-300"
                    onClick={() => handlePageChange(page)}
                    aria-label={`Page ${page}`}
                    aria-current={currentPage === page ? "page" : undefined}
                  >
                    {page}
                  </Button>
                );
              }
              return null;
            })}

            <span className="px-2 text-muted-foreground">...</span>

            <Button
              variant={
                currentPage === Math.max(totalPages, 3) ? "default" : "outline"
              }
              size="sm"
              className="w-8 h-8 p-0 border border-gray-300"
              onClick={() => handlePageChange(Math.max(totalPages, 3))}
              aria-label={`Page ${Math.max(totalPages, 3)}`}
              aria-current={
                currentPage === Math.max(totalPages, 3) ? "page" : undefined
              }
            >
              {Math.max(totalPages, 3)}
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === Math.max(totalPages, 3)}
              aria-label="Next page"
              className="border border-gray-300"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
