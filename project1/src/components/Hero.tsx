import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

const Hero: React.FC = () => {
  return (
    // <section className="relative z-0 h-[97.2vh] min-h-[97.2vh] overflow-hidden pt-10">
    <section className="relative z-0 min-h-screen overflow-hidden pt-20 bg-gray-900 sm:bg-transparent">
      {/* Background Video */}
      
      <div className="absolute inset-0 overflow-hidden hidden sm:block">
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
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 to-green-700/90" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-center ">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          {/* Decorative Element */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-4 "
          >
           
            <Sparkles className="invisible md:visible text-yellow-400 h-8 w-8" />
          
          </motion.div>

          {/* Title with Gradient Text */}
          {/* <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight"> */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-yellow-200 to-yellow-400 text-transparent bg-clip-text">
              Spotlighting African Journals
            </span>
          </h1>

          {/* Subtitle with Adjacent Dark Overlay */}
          <div className="relative">
            <div className="absolute -left-6 top-0 bottom-0 w-1 bg-yellow-400" />
            {/* <p className="text-xl md:text-2xl text-gray-200 mb-8 pl-6 leading-relaxed"> */}
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 pl-6 leading-relaxed">
              Welcome to{" "}
              <span className="text-yellow-400 font-semibold">
                Afrika Journals
              </span>
              , your premier hub for{" "}
              <span className="text-white font-semibold">
                cutting-edge African research
              </span>{" "}
              and scholarly excellence. We are committed to{" "}
              <span className="text-yellow-400 font-semibold">
                elevating African academia{" "}
              </span>
               by showcasing groundbreaking research and fostering global
              visibility for African journals.
            </p>
          </div>

          {/* Enhanced CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            // className="flex items-center gap-4"
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <button className="group relative px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center gap-2">
              Get Started Now
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#learn-more"
              className="text-gray-300 hover:text-white transition-colors duration-300"
            >
              Learn More →
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Gradient Overlay for Bottom Section */}
      {/* <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent" /> */}
     <div className="absolute inset-x-0 bottom-0 h-32 sm:h-40 md:h-48 bg-gradient-to-t from-white to-transparent pointer-events-none" />

      
      
    </section>
  );
};

export default Hero;
