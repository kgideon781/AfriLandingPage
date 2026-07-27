// import React, { useState, useRef, useEffect } from "react";
// import { motion } from "framer-motion";
// import {
//   Sparkles,
//   ArrowRight,
//   FileEdit,
//   BookOpen,
//   FileText,
//   Layers,
//   Users,
// } from "lucide-react";

// const cards = [
//   {
//     icon: FileEdit,
//     title: "Submit manuscript",
//     desc: "Upload and track your research manuscript submission.",
//     href: "https://dashboard.afrikajournals.org",
//   },
//   {
//     icon: BookOpen,
//     title: "Add journal",
//     desc: "Register and list your African journal on the platform.",
//     href: "https://dashboard.afrikajournals.org/journal_update",
//   },
//   {
//     icon: FileText,
//     title: "Publish article",
//     desc: "Submit articles for review and publication in indexed journals.",
//     href: "https://dashboard.afrikajournals.org/article_update",
//   },
//   {
//     icon: Layers,
//     title: "Manage volumes",
//     desc: "Create and organise journal volumes and issues easily.",
//     href: "https://dashboard.afrikajournals.org/volumes",
//   },
//   {
//     icon: Users,
//     title: "Editor dashboard",
//     desc: "Review submissions and manage your editorial workflows.",
//     href: "https://dashboard.afrikajournals.org",
//   },
// ];

// const loopCards = [...cards, ...cards, ...cards];

// const CARD_WIDTH = 280;
// const CARD_GAP = 16;
// const CARD_STEP = CARD_WIDTH + CARD_GAP;

// const Hero: React.FC = () => {
//   const [offset, setOffset] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const rafRef = useRef<number | null>(null);
//   const lastTimeRef = useRef<number | null>(null);
//   const offsetRef = useRef(0);
//   const totalWidth = cards.length * CARD_STEP;

//   useEffect(() => {
//     const speed = 0.05;
//     const animate = (timestamp: number) => {
//       if (!paused) {
//         if (lastTimeRef.current !== null) {
//           const delta = timestamp - lastTimeRef.current;
//           offsetRef.current = (offsetRef.current + speed * delta) % totalWidth;
//           setOffset(offsetRef.current);
//         }
//         lastTimeRef.current = timestamp;
//       } else {
//         lastTimeRef.current = null;
//       }
//       rafRef.current = requestAnimationFrame(animate);
//     };
//     rafRef.current = requestAnimationFrame(animate);
//     return () => {
//       if (rafRef.current) cancelAnimationFrame(rafRef.current);
//     };
//   }, [paused, totalWidth]);

//   return (
//     <section
//       className="relative z-0 overflow-hidden bg-gray-900 sm:bg-transparent flex flex-col"
//       style={{ height: "100vh" }}
//     >
//       {/* Background Video */}
//       <div className="absolute inset-0 overflow-hidden hidden sm:block">
//         <video
//           autoPlay
//           loop
//           muted
//           playsInline
//           className="absolute w-full h-full object-cover"
//         >
//           <source src="/_prompt_for_202507070341.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>
//         <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 to-green-900/90" />
//       </div>

//       {/* Top content — grows to fill available space */}
//       <div className="relative flex-1 flex items-center max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 pt-20">
//         <motion.div
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//           className="w-full max-w-3xl"
//         >
//           {/* Sparkle */}
//           <motion.div
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ delay: 0.2 }}
//             className="mb-3"
//           >
//             <Sparkles className="invisible md:visible text-yellow-400 h-7 w-7" />
//           </motion.div>

//           {/* Title */}
//           <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
//             <span className="bg-gradient-to-r from-white via-yellow-200 to-yellow-400 text-transparent bg-clip-text">
//               Spotlighting African Journals
//             </span>
//           </h1>

//           {/* Subtitle */}
//           <div className="relative mb-6">
//             <div className="absolute -left-6 top-0 bottom-0 w-1 bg-yellow-400" />
//             <p className="text-sm sm:text-base md:text-lg text-gray-300 pl-6 leading-relaxed">
//               Welcome to{" "}
//               <span className="text-yellow-400 font-semibold">Afrika Journals</span>
//               , your premier hub for{" "}
//               <span className="text-white font-semibold">cutting-edge African research</span>{" "}
//               and scholarly excellence. Committed to{" "}
//               <span className="text-yellow-400 font-semibold">elevating African academia</span>{" "}
//               by showcasing groundbreaking research and fostering global visibility.
//             </p>
//           </div>

//           {/* CTA Buttons */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4 }}
//             className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
//           >
//             <a
//               href="https://dashboard.afrikajournals.org/sign-up"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="group relative px-7 py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold rounded-full transition-all duration-300 transform hover:scale-105 flex items-center gap-2 text-sm"
//             >
//               Register Now To Get Started
//               <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
//             </a>
//             <a
//               href="https://dashboard.afrikajournals.org/sign-in"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
//             >
//               Log In→
//             </a>
//           </motion.div>
//         </motion.div>
//       </div>

//       {/* Carousel — pinned to bottom, full width */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.6 }}
//         className="relative w-full pb-10 pt-4"
//       >
//         <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-3 px-6 sm:px-10 lg:px-16">
//           Quick access
//         </p>

//         <div
//           className="relative w-full overflow-hidden"
//           onMouseEnter={() => setPaused(true)}
//           onMouseLeave={() => setPaused(false)}
//         >
//           {/* Left fade */}
//           <div
//             className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
//             style={{ background: "linear-gradient(to right, rgba(4,20,12,0.95), transparent)" }}
//           />
//           {/* Right fade */}
//           <div
//             className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
//             style={{ background: "linear-gradient(to left, rgba(4,20,12,0.95), transparent)" }}
//           />

//           {/* Moving track */}
//           <div
//             className="flex"
//             style={{
//               transform: `translateX(-${offset}px)`,
//               willChange: "transform",
//               gap: CARD_GAP,
//               paddingLeft: CARD_GAP,
//             }}
//           >
//             {loopCards.map(({ icon: Icon, title, desc, href }, i) => (
//               <a
//                 key={`${title}-${i}`}
//                 href={href}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 style={{ minWidth: CARD_WIDTH, width: CARD_WIDTH }}
//                 className="group flex-shrink-0 bg-white/[0.07] hover:bg-white/[0.13] border border-white/10 hover:border-yellow-400/70 rounded-2xl p-5 transition-all duration-300"
//               >
//                 <div className="w-10 h-10 rounded-xl bg-yellow-400/10 flex items-center justify-center mb-3">
//                   <Icon className="w-5 h-5 text-yellow-400" />
//                 </div>
//                 <p className="text-white font-semibold text-sm mb-1">{title}</p>
//                 <p className="text-gray-400 text-xs leading-relaxed mb-3">{desc}</p>
//                 <span className="flex items-center gap-1 text-yellow-400 text-xs font-medium">
//                   Go to dashboard
//                   <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
//                 </span>
//               </a>
//             ))}
//           </div>
//         </div>
//       </motion.div>
//       <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-white to-transparent pointer-events-none" />
//     </section>
//   );
// };

// export default Hero;







import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  FileEdit,
  BookOpen,
  FileText,
  Layers,
  Users,
} from "lucide-react";

const cards = [
  {
    icon: FileEdit,
    title: "Submit manuscript",
    desc: "Upload and track your research manuscript submission.",
    href: "https://dashboard.afrikajournals.org/submit_manuscripts",
  },
  {
    icon: BookOpen,
    title: "Submit a Journal",
    desc: "Register your African journal for approval and listing on the platform.",
    href: "https://dashboard.afrikajournals.org/submit_journal",
  },
  {
    icon: FileText,
    title: "Publish article",
    desc: "Submit articles for review and publication in indexed journals.",
    href: "https://dashboard.afrikajournals.org/article_update",
  },
  {
    icon: Layers,
    title: "Manage volumes",
    desc: "Create and organise journal volumes and issues easily.",
    href: "https://dashboard.afrikajournals.org/volumes",
  },
  {
    icon: Users,
    title: "Editor dashboard",
    desc: "Review submissions and manage your editorial workflows.",
    href: "https://dashboard.afrikajournals.org",
  },
];

const loopCards = [...cards, ...cards, ...cards];

const CARD_WIDTH = 280;
const CARD_GAP = 16;
const CARD_STEP = CARD_WIDTH + CARD_GAP;

const Hero: React.FC = () => {
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const offsetRef = useRef(0);

  const totalWidth = cards.length * CARD_STEP;

  useEffect(() => {
    const speed = 0.05;

    const animate = (timestamp: number) => {
      if (!paused) {
        if (lastTimeRef.current !== null) {
          const delta = timestamp - lastTimeRef.current;

          offsetRef.current =
            (offsetRef.current + speed * delta) % totalWidth;

          setOffset(offsetRef.current);
        }

        lastTimeRef.current = timestamp;
      } else {
        lastTimeRef.current = null;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [paused, totalWidth]);

  return (
    <section
      className="relative z-0 overflow-hidden bg-gray-900 sm:bg-transparent flex flex-col"
      style={{ minHeight: "100vh" }}
    >
      {/* Background Video */}
      <div className="absolute inset-0 overflow-hidden hidden sm:block z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
        >
          <source src="/_prompt_for_202507070341.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 to-green-900/90" />
      </div>

      {/* Top content */}
      <div className="relative z-20 flex-1 flex items-center max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 pt-12 md:pt-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-3xl"
        >
          {/* Sparkle */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-3"
          >
            <Sparkles className="invisible md:visible text-yellow-400 h-7 w-7" />
          </motion.div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            <span className="bg-gradient-to-r from-white via-yellow-200 to-yellow-400 text-transparent bg-clip-text">
              Spotlighting African Journals
            </span>
          </h1>

          {/* Subtitle */}
          <div className="relative mb-6">
            <div className="absolute -left-6 top-0 bottom-0 w-1 bg-yellow-400" />

            <p className="text-sm sm:text-base md:text-lg text-gray-300 pl-6 leading-relaxed">
              Welcome to{" "}
              <span className="text-yellow-400 font-semibold">
                Afrika Journals
              </span>
              , your premier hub for{" "}
              <span className="text-white font-semibold">
                cutting-edge African research
              </span>{" "}
              and scholarly excellence. Committed to{" "}
              <span className="text-yellow-400 font-semibold">
                elevating African academia
              </span>{" "}
              by showcasing groundbreaking research and fostering global
              visibility.
            </p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <a
              href="https://dashboard.afrikajournals.org/sign-up"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-7 py-3 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold rounded-full transition-all duration-300 transform hover:scale-105 flex items-center gap-2 text-sm"
            >
              Register Now To Get Started
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="https://dashboard.afrikajournals.org/sign-in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
            >
              Log In→
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Carousel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="relative w-full pb-12 md:pb-10 pt-4 flex-shrink-0 z-20"
      >
        <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-3 px-6 sm:px-10 lg:px-16">
          Quick access
        </p>

        <div
          className="relative w-full overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left fade */}
          <div
            className="absolute left-0 top-0 bottom-0 w-8 md:w-20 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgba(4,20,12,0.95), transparent)",
            }}
          />

          {/* Right fade */}
          <div
            className="absolute right-0 top-0 bottom-0 w-8 md:w-20 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to left, rgba(4,20,12,0.95), transparent)",
            }}
          />

          {/* Moving track */}
          <div
            className="flex"
            style={{
              transform: `translateX(-${offset}px)`,
              willChange: "transform",
              gap: CARD_GAP,
              paddingLeft: CARD_GAP,
            }}
          >
            {loopCards.map(({ icon: Icon, title, desc, href }, i) => (
              <a
                key={`${title}-${i}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  minWidth: CARD_WIDTH,
                  width: CARD_WIDTH,
                }}
                className="group flex-shrink-0 bg-white/[0.07] hover:bg-white/[0.13] border border-white/10 hover:border-yellow-400/70 rounded-2xl p-5 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-yellow-400/10 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-yellow-400" />
                </div>

                <p className="text-white font-semibold text-sm mb-1">
                  {title}
                </p>

                <p className="text-gray-400 text-xs leading-relaxed mb-3">
                  {desc}
                </p>

                <span className="flex items-center gap-1 text-yellow-400 text-xs font-medium">
                  Go to dashboard
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;