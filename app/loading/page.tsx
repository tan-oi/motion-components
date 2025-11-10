"use client";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import { useState, useEffect } from "react";

const loadingText = [
  "Getting started",
  "Warming up the thingy",
  "Thinking about the result",
  "Printing",
];

export default function LoadingComponent() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((index) => (index + 1) % 4);
    }, 1300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-neutral-950 min-h-screen flex items-center justify-center">
      <div className="w-full w-xl mx-auto px-8 space-y-4">
        <div className="flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1.05 }}
              exit={{ opacity: 0, y: -10, scale: 0.92 }}
              transition={{ duration: 0.6, ease: "easeIn" }}
              className="text-gray-50 text-lg font-['JetBrains_Mono',monospace]"
            >
              {loadingText[index]}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="w-full h-5 rounded-full bg-gray-300 relative overflow-hidden">
          <motion.div className="absolute left-0 top-0 h-full w-4/5 rounded-full  bg-blue-600 overflow-hidden">
            <motion.div
              className="absolute w-1/3 border-blue-500/40 shadow-xl h-full bg-[linear-gradient(to_right,transparent_0%,rgba(0,255,255,0.05)_5%,rgba(0,255,255,0.25)_25%,rgb(34,211,238)_50%,rgba(0,255,255,0.4)_75%,rgba(0,255,255,0.15)_90%,transparent_100%)] blur-[4px] "
              animate={{
                x: ["-100%", "300%"],
              }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
