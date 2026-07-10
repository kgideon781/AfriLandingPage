"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Globe2 } from "lucide-react";
import UserAccountNav from "@/components/Journals/user-account-nav";

interface HeroProps {
  totalJournals: number;
}

export function Hero({ totalJournals }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-20 md:py-24">
      {/* Subtle radial + top-fade so the hero reads as a distinct band */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_hsl(var(--brand)/0.10),_transparent_65%)]" />

      <div className="absolute right-4 top-4 z-10">
        <UserAccountNav isLoggedIn={false} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mx-auto max-w-5xl px-6 text-center"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          The catalogue
        </p>
        <h1 className="brand-wordmark mb-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
          Discover African Academic Excellence
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-sm text-muted-foreground md:text-base">
          Search {totalJournals.toLocaleString()} peer-reviewed journals from
          across Africa — filter by discipline, country, indexing status and
          more.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              icon: BookOpen,
              title: "Peer-Reviewed",
              description: "Quality-assured academic content",
            },
            {
              icon: GraduationCap,
              title: "Multi-Disciplinary",
              description: "Covering diverse academic fields",
            },
            {
              icon: Globe2,
              title: "Pan-African",
              description: "Research from across the continent",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="surface-card p-6 text-left"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand/15 text-brand">
                <feature.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-1 font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
