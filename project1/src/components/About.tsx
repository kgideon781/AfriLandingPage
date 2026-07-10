import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Users,
  Search,
  Network,
  Award,
  BarChart as ChartBar,
  Globe2,
} from "lucide-react";

const About = () => {
  const [currentSection, setCurrentSection] = useState(0);

  const sections = [
    {
      title: "Research Excellence",
      description:
        "Empowering researchers, scholars, and institutions across Africa through innovative digital publishing solutions and worldwide academic visibility.",
      features: [
        {
          icon: <BookOpen className="w-6 h-6 text-brand" />,
          title: "Comprehensive Research Repository",
          description:
            "Leveraging advanced analytics and meticulous curation to empower scholars and researchers through cutting-edge indexing and intuitive search frameworks.",
        },
        {
          icon: <Users className="w-6 h-6 text-brand" />,
          title: "Expert Peer Review Process",
          description:
            "Rigorous evaluation led by distinguished expert reviewers, ensuring only impactful and high-quality research is featured.",
        },
        {
          icon: <Search className="w-6 h-6 text-brand" />,
          title: "Enhanced Visibility",
          description:
            "Unparalleled access to African journals and research publications, elevating scholars' contributions to global academia.",
        },
        {
          icon: <Network className="w-6 h-6 text-brand" />,
          title: "Global Collaboration Network",
          description:
            "Fostering meaningful networking opportunities for scholars to collaborate, exchange ideas, and shape academic discourse.",
        },
      ],
    },
    {
      title: "Academic Impact",
      description:
        "Leading the transformation of African academic publishing through technological innovation and global collaboration.",
      features: [
        {
          icon: <Award className="w-6 h-6 text-brand" />,
          title: "Citation Impact",
          description:
            "Track and enhance your research impact with comprehensive citation metrics and analytics tools.",
        },
        {
          icon: <Globe2 className="w-6 h-6 text-brand" />,
          title: "International Reach",
          description:
            "Connect with researchers worldwide and expand the reach of African scholarship across continents.",
        },
        {
          icon: <Network className="w-6 h-6 text-brand" />,
          title: "Research Networks",
          description:
            "Build and maintain valuable connections within your field through our extensive academic network.",
        },
        {
          icon: <Search className="w-6 h-6 text-brand" />,
          title: "Discovery Tools",
          description:
            "Access advanced search and discovery tools to find relevant research and potential collaborators.",
        },
      ],
    },
  ];

  const handlePrevious = () => {
    setCurrentSection((current) =>
      current > 0 ? current - 1 : sections.length - 1
    );
  };

  const handleNext = () => {
    setCurrentSection((current) =>
      current < sections.length - 1 ? current + 1 : 0
    );
  };

  const currentContent = sections[currentSection];

  return (
    <div className="relative w-full overflow-hidden py-20">
      {/* Subtle brand-tinted radial glow to lift the section from the base bg */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_hsl(var(--brand)/0.08),_transparent_60%)]" />
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            The mission
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 brand-wordmark">
            Why Afrika Journals?
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-3xl mx-auto">
            {currentContent.description}
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left Column - Features List */}
          <div className="space-y-6">
            {currentContent.features.map((feature, index) => (
              <div
                key={index}
                className="surface-card flex items-start gap-4 p-5"
              >
                <div className="flex-shrink-0 rounded-lg bg-brand/15 p-2">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - Highlight Box */}
          <div className="surface-card p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              Join Our Academic Community
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
              Be part of our mission to amplify African voices in academia.
              Explore our platform and discover the wealth of knowledge and
              innovation emerging from the continent.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-brand" />
                <span className="text-muted-foreground text-sm">
                  Internationally recognized publications
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ChartBar className="h-5 w-5 text-brand" />
                <span className="text-muted-foreground text-sm">
                  Impact factor tracking
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Globe2 className="h-5 w-5 text-brand" />
                <span className="text-muted-foreground text-sm">
                  Global research visibility
                </span>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={handlePrevious}
                className="flex items-center gap-2 rounded-lg border border-border/60 bg-muted/40 px-4 py-2 text-sm text-foreground hover:border-brand/40 hover:bg-brand/10 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                onClick={handleNext}
                className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground hover:bg-brand/90 transition-colors"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Contribute?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto text-sm md:text-base">
            Join thousands of researchers and institutions who are already part
            of our growing academic community.
          </p>
          <button
            className="rounded-full bg-brand px-8 py-3 font-semibold text-brand-foreground hover:bg-brand/90 transition-colors"
            onClick={() => window.open("https://dashboard.afrikajournals.org", "_blank")}
          >
            Submit Your Manuscripts
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
