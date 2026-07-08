// import React, { useState, useEffect, useRef } from "react";
// import { ComposableMap, Geographies, Geography } from "react-simple-maps";
// import { motion } from "framer-motion";
// import { BASE_URL, API_ENDPOINTS } from "@/components/Journals/lib/config";
// interface TooltipState {
//   content: string;
//   count: number | null;
//   x: number;
//   y: number;
//   visible: boolean;
// }

// interface WorldmapProps {
//   onCountryClick: (country: string) => void;
// }

// // Normalize API country names to match GeoJSON names
// // const nameMap: Record<string, string> = {
// //   "Democratic Republic of Congo": "Democratic Republic of the Congo",
// //   "Côte d'Ivoire": "Ivory Coast",
// //   "Republic of Congo": "Congo",
// //   "Gambia, The": "Gambia",
// // };

// // const nameMap: Record<string, string> = {
// //   "Democratic Republic of Congo": "Democratic Republic of the Congo",
// //   "Côte d'Ivoire": "Ivory Coast",
// //   "Republic of Congo": "Congo",
// //   "Gambia, The": "Gambia",
// //   "Dem. Rep. Congo": "Democratic Republic of the Congo",
// // };

// const nameMap: Record<string, string> = {
//   "Democratic Republic of Congo": "DR Congo",
//   "Côte d'Ivoire": "Ivory Coast",
//   "Republic of Congo": "Congo",
//   "Gambia, The": "Gambia",
//   "Dem. Rep. Congo": "DR Congo",
// };

// function getColor(count: number): string {
//   if (count >= 500) return "#14532d"; // darkest green
//   if (count >= 200) return "#166534";
//   if (count >= 100) return "#15803d";
//   if (count >= 50)  return "#16a34a";
//   if (count >= 20)  return "#22c55e";
//   if (count >= 10)  return "#4ade80";
//   if (count >= 5)   return "#86efac";
//   return "#bbf7d0";              // lightest — 1–4 journals
// }

// const Worldmap: React.FC<WorldmapProps> = ({ onCountryClick }) => {
//   const [tooltip, setTooltip] = useState<TooltipState>({
//     content: "", count: null, x: 0, y: 0, visible: false,
//   });
//   const [journalCounts, setJournalCounts] = useState<Record<string, number>>({});
//   const [loading, setLoading] = useState(true);
//   const containerRef = useRef<HTMLDivElement>(null);
//   const [mapScale, setMapScale] = useState(600);

//   // fetch("http://localhost:8000/journal_api/api/journals/country-count/")
//   useEffect(() => {
//     fetch(`${BASE_URL}/journal_api/api/journals/country-count/`)
//       .then((r) => r.json())
//       .then((data: { country: string | null; journal_count: number }[]) => {
//         const map: Record<string, number> = {};
//         data.forEach(({ country, journal_count }) => {
//           if (!country) return;
//           const normalized = nameMap[country] ?? country;
//           map[normalized] = journal_count;
//         });
//         setJournalCounts(map);
//         console.log("Mapped countries:", Object.keys(map));
//       })
//       .catch(console.error)
//       .finally(() => setLoading(false));
//   }, []);

//   // useEffect(() => {
//   //   const compute = () => {
//   //     const w = containerRef.current?.offsetWidth || window.innerWidth;
//   //     setMapScale(w * 0.62);
//   //   };
//   //   compute();
//   //   window.addEventListener("resize", compute);
//   //   return () => window.removeEventListener("resize", compute);
//   // }, []);

//   useEffect(() => {
//     const compute = () => {
//       const w = containerRef.current?.offsetWidth || window.innerWidth;
//       const scale = w * 0.62;
//       // Minimum scale so map never gets too small on mobile
//       setMapScale(Math.max(scale, 320));
//     };
//     compute();
//     window.addEventListener("resize", compute);
//     return () => window.removeEventListener("resize", compute);
//   }, []);

//   return (
//     <div className="relative flex flex-col items-center w-full py-8">

//       {/* Header */}
//       <motion.header
//         initial={{ opacity: 0, y: -16 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: true }}
//         className="mb-6 text-center z-10 relative px-4 w-full"
//       >
//         <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-1.5 mb-4">
//           <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
//           <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">
//             Interactive Map
//           </span>
//         </div>
//         <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-3 leading-tight">
//           <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-green-400 text-transparent bg-clip-text">
//             African Journal Explorer
//           </span>
//         </h2>
//         <p className="text-gray-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
//           Click on any country to{" "}
//           <span className="text-yellow-400 font-semibold">explore journals</span>,{" "}
//           <span className="text-green-400 font-semibold">articles</span>, and{" "}
//           <span className="text-white font-semibold">research output</span>{" "}
//           from across Africa
//         </p>
//       </motion.header>

//       {/* Legend */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ delay: 0.3 }}
//         viewport={{ once: true }}
//         className="flex items-center gap-3 flex-wrap justify-center mb-4 px-4 z-10"
//       >
//         <span className="text-xs text-gray-400 mr-1">Journals:</span>
//         {[
//           { color: "#bbf7d0", label: "1–4" },
//           { color: "#86efac", label: "5–9" },
//           { color: "#4ade80", label: "10–19" },
//           { color: "#22c55e", label: "20–49" },
//           { color: "#16a34a", label: "50–99" },
//           { color: "#15803d", label: "100–199" },
//           { color: "#166534", label: "200–499" },
//           { color: "#14532d", label: "500+" },
//         ].map(({ color, label }) => (
//           <div key={label} className="flex items-center gap-1">
//             <span className="w-3 h-3 rounded-sm inline-block" style={{ background: color }} />
//             <span className="text-xs text-gray-400">{label}</span>
//           </div>
//         ))}
//         <div className="flex items-center gap-1">
//           <span className="w-3 h-3 rounded-sm inline-block bg-gray-700" />
//           <span className="text-xs text-gray-400">No data</span>
//         </div>
//       </motion.div>

//       {/* Map */}
//       <motion.div
//         ref={containerRef}
//         initial={{ opacity: 0, scale: 0.98 }}
//         whileInView={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.7, delay: 0.2 }}
//         viewport={{ once: true }}
//         className="w-full z-10"
//         // style={{ height: "900px" }}
//         style={{ height: "clamp(500px, 90vw, 900px)" }}
//       >
//         {!loading && mapScale > 0 && (
//           <ComposableMap
//             projection="geoAzimuthalEqualArea"
//             projectionConfig={{ scale: mapScale, center: [17, 2] }}
//             style={{ width: "100%", height: "100%" }}
//             className="touch-none outline-none"
//           >
//             {/* geography="https://raw.githubusercontent.com/codeforgermany/click_that_hood/main/public/data/africa.geojson" */}
            
//             <Geographies geography="/africa.geojson">
//               {({ geographies }) =>
//                 geographies.map((geo) => {
//                   const countryName = geo.properties.name as string;
//                   // if (countryName.toLowerCase().includes("congo")) console.log("GeoJSON Congo:", countryName); // 👈 add this
//                   const count = journalCounts[countryName] ?? null;
//                   const defaultFill = count !== null ? getColor(count) : "#1f2937";

//                   return (
//                     <Geography
//                       key={geo.rsmKey}
//                       geography={geo}
//                       style={{
//                         default: {
//                           fill: defaultFill,
//                           stroke: "rgba(250,204,21,0.3)",
//                           strokeWidth: 0.5,
//                           outline: "none",
//                         },
//                         hover: {
//                           fill: "#facc15",
//                           stroke: "rgba(250,204,21,0.95)",
//                           strokeWidth: 1,
//                           cursor: "pointer",
//                           outline: "none",
//                           filter: "drop-shadow(0 0 8px rgba(250,204,21,0.5))",
//                         },
//                         pressed: {
//                           fill: "#eab308",
//                           stroke: "rgba(250,204,21,1)",
//                           strokeWidth: 1.5,
//                           outline: "none",
//                         },
//                       }}
//                       onMouseEnter={(e) =>
//                         setTooltip({ content: countryName, count, x: e.clientX, y: e.clientY, visible: true })
//                       }
//                       onMouseMove={(e) =>
//                         setTooltip((prev) => ({ ...prev, x: e.clientX, y: e.clientY }))
//                       }
//                       onMouseLeave={() =>
//                         setTooltip((prev) => ({ ...prev, visible: false }))
//                       }
//                       onClick={() => onCountryClick(countryName)}
//                     />
//                   );
//                 })
//               }
//             </Geographies>
//           </ComposableMap>
//         )}
//         {loading && (
//           <div className="w-full h-full flex items-center justify-center">
//             <span className="text-green-400 animate-pulse text-sm">Loading map data…</span>
//           </div>
//         )}
//       </motion.div>

      

//       {/* Hint */}
//       <p className="text-xs text-green-400/50 mt-2 flex items-center gap-2 z-10">
//         <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse inline-block" />
//         Hover to see journal count · Click to explore
//       </p>

//       {/* Tooltip */}
//       {tooltip.visible && (
//         <div
//           className="fixed z-50 pointer-events-none"
//           style={{ left: tooltip.x + 14, top: tooltip.y - 64 }}
//         >
//           <div
//             className="rounded-xl px-4 py-2.5 min-w-[160px]"
//             style={{ background: "#0f2a18", border: "0.5px solid rgba(250,204,21,0.4)" }}
//           >
//             <p className="text-yellow-200 font-semibold text-sm">{tooltip.content}</p>
//             {tooltip.count !== null ? (
//               <p className="text-green-400 text-xs mt-0.5">
//                 <span className="text-white font-semibold">{tooltip.count.toLocaleString()}</span> journal{tooltip.count !== 1 ? "s" : ""}
//               </p>
//             ) : (
//               <p className="text-gray-400 text-xs mt-0.5">No journals listed</p>
//             )}
//             <p className="text-gray-500 text-xs mt-0.5">Click to explore</p>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Worldmap;






import React, { useState, useEffect, useRef } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { motion } from "framer-motion";
import { BASE_URL } from "@/components/Journals/lib/config";

interface TooltipState {
  content: string;
  count: number | null;
  x: number;
  y: number;
  visible: boolean;
}

interface WorldmapProps {
  onCountryClick: (country: string) => void;
}

const nameMap: Record<string, string> = {
  "Democratic Republic of Congo": "DR Congo",
  "Côte d'Ivoire": "Ivory Coast",
  "Republic of Congo": "Congo",
  "Gambia, The": "Gambia",
  "Dem. Rep. Congo": "DR Congo",
};

function getColor(count: number): string {
  if (count >= 500) return "#14532d";
  if (count >= 200) return "#166534";
  if (count >= 100) return "#15803d";
  if (count >= 50)  return "#16a34a";
  if (count >= 20)  return "#22c55e";
  if (count >= 10)  return "#4ade80";
  if (count >= 5)   return "#86efac";
  return "#bbf7d0";
}

const Worldmap: React.FC<WorldmapProps> = ({ onCountryClick }) => {
  const [tooltip, setTooltip] = useState<TooltipState>({
    content: "", count: null, x: 0, y: 0, visible: false,
  });
  const [journalCounts, setJournalCounts] = useState<Record<string, number>>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const [mapScale, setMapScale] = useState(() => {
    const w = window.innerWidth;
    if (w < 640) return Math.max(w * 1.4, 500);
    return Math.max(w * 0.62, 500);
  });

  // Fetch journal counts — map shows immediately, colors fill in when data arrives
  useEffect(() => {
    fetch(`${BASE_URL}/journal_api/api/journals/country-count/`)
      .then((r) => r.json())
      .then((data: { country: string | null; journal_count: number }[]) => {
        const map: Record<string, number> = {};
        data.forEach(({ country, journal_count }) => {
          if (!country) return;
          const normalized = nameMap[country] ?? country;
          map[normalized] = journal_count;
        });
        setJournalCounts(map);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    const compute = () => {
      const el = containerRef.current;
      if (!el) return;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      // Africa fits in ~1.31 rad wide x 1.26 rad tall in geoAzimuthalEqualArea
      // centered at [17, 0]. Scale = min(w/1.31, h/1.26) is the exact fit;
      // 0.85 leaves 15%% padding around the continent.
      const fitScale = Math.min(w / 1.31, h / 1.26) * 0.85;
      setMapScale(Math.max(fitScale, 250));
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  return (
    <div className="relative flex flex-col items-center w-full py-8">

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-6 text-center z-10 relative px-4 w-full"
      >
        <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-1.5 mb-4">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
          <span className="text-yellow-400 text-xs font-semibold uppercase tracking-widest">
            Interactive Map
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-3 leading-tight">
          <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-green-400 text-transparent bg-clip-text">
            African Journal Explorer
          </span>
        </h2>
        <p className="text-gray-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
          Click on any country to{" "}
          <span className="text-yellow-400 font-semibold">explore journals</span>,{" "}
          <span className="text-green-400 font-semibold">articles</span>, and{" "}
          <span className="text-white font-semibold">research output</span>{" "}
          from across Africa
        </p>
      </motion.header>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        viewport={{ once: true }}
        className="flex items-center gap-3 flex-wrap justify-center mb-4 px-4 z-10"
      >
        <span className="text-xs text-gray-400 mr-1">Journals:</span>
        {[
          { color: "#bbf7d0", label: "1–4" },
          { color: "#86efac", label: "5–9" },
          { color: "#4ade80", label: "10–19" },
          { color: "#22c55e", label: "20–49" },
          { color: "#16a34a", label: "50–99" },
          { color: "#15803d", label: "100–199" },
          { color: "#166534", label: "200–499" },
          { color: "#14532d", label: "500+" },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm inline-block" style={{ background: color }} />
            <span className="text-xs text-gray-400">{label}</span>
          </div>
        ))}
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm inline-block bg-gray-700" />
          <span className="text-xs text-gray-400">No data</span>
        </div>
      </motion.div>

      {/* Map — always renders immediately, colors populate when API responds */}
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        viewport={{ once: true }}
        className="w-full z-10"
        style={{ height: "clamp(600px, 150vw, 900px)" }}
      >
        <ComposableMap
          projection="geoAzimuthalEqualArea"
          projectionConfig={{ scale: mapScale, center: [17, 0] }}
          style={{ width: "100%", height: "100%" }}
          className="touch-none outline-none"
        >
          <Geographies geography="/africa.geojson">
            {({ geographies }) =>
              geographies.map((geo) => {
                const countryName = geo.properties.name as string;
                const count = journalCounts[countryName] ?? null;
                const defaultFill = count !== null ? getColor(count) : "#1f2937";

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    style={{
                      default: {
                        fill: defaultFill,
                        stroke: "rgba(250,204,21,0.3)",
                        strokeWidth: 0.5,
                        outline: "none",
                      },
                      hover: {
                        fill: "#facc15",
                        stroke: "rgba(250,204,21,0.95)",
                        strokeWidth: 1,
                        cursor: "pointer",
                        outline: "none",
                        filter: "drop-shadow(0 0 8px rgba(250,204,21,0.5))",
                      },
                      pressed: {
                        fill: "#eab308",
                        stroke: "rgba(250,204,21,1)",
                        strokeWidth: 1.5,
                        outline: "none",
                      },
                    }}
                    onMouseEnter={(e) =>
                      setTooltip({ content: countryName, count, x: e.clientX, y: e.clientY, visible: true })
                    }
                    onMouseMove={(e) =>
                      setTooltip((prev) => ({ ...prev, x: e.clientX, y: e.clientY }))
                    }
                    onMouseLeave={() =>
                      setTooltip((prev) => ({ ...prev, visible: false }))
                    }
                    onClick={() => onCountryClick(countryName)}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>
      </motion.div>

      {/* Hint */}
      <p className="text-xs text-green-400/50 mt-2 flex items-center gap-2 z-10">
        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse inline-block" />
        Hover to see journal count · Click to explore
      </p>

      {/* Tooltip */}
      {tooltip.visible && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{ left: tooltip.x + 14, top: tooltip.y - 64 }}
        >
          <div
            className="rounded-xl px-4 py-2.5 min-w-[160px]"
            style={{ background: "#0f2a18", border: "0.5px solid rgba(250,204,21,0.4)" }}
          >
            <p className="text-yellow-200 font-semibold text-sm">{tooltip.content}</p>
            {tooltip.count !== null ? (
              <p className="text-green-400 text-xs mt-0.5">
                <span className="text-white font-semibold">{tooltip.count.toLocaleString()}</span> journal{tooltip.count !== 1 ? "s" : ""}
              </p>
            ) : (
              <p className="text-gray-400 text-xs mt-0.5">No journals listed</p>
            )}
            <p className="text-gray-500 text-xs mt-0.5">Click to explore</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Worldmap;
