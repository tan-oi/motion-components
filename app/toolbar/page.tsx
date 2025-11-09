"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Settings, Palette, Type, Zap, Box, Circle } from "lucide-react";

export default function MotionToolbar() {
  const [activeMode, setActiveMode] = useState("design");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [intensity, setIntensity] = useState(50);

  const slideVariants = {
    hidden: {
      width: 0,
      opacity: 0,
      marginLeft: 0,
      marginRight: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as any },
    },
    visible: {
      width: "auto",
      opacity: 1,
      marginLeft: 0,
      marginRight: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as any, delay: 0.1 },
    },
    exit: {
      width: 0,
      opacity: 0,
      marginLeft: 0,
      marginRight: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 1, 1] as any },
    },
  };

  const layoutTransition = {
    layout: {
      duration: 0.65,
      ease: [0.4, 0, 0.2, 1] as any,
    },
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-2 text-center">
          Toolbar Demo
        </h1>
        <p className="text-slate-400 text-center mb-8">
          Toggle options to see smooth animations
        </p>

        <motion.div
          className="flex gap-3 items-center bg-slate-900/80 backdrop-blur-sm p-4 rounded-xl border border-slate-800 shadow-2xl flex-wrap"
          layout
          transition={layoutTransition.layout}
        >
          
          <motion.div layout transition={layoutTransition.layout}>
            <select
              value={activeMode}
              onChange={(e) => setActiveMode(e.target.value)}
              className="bg-slate-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="design">Design Mode</option>
              <option value="code">Code Mode</option>
              <option value="preview">Preview Mode</option>
            </select>
          </motion.div>

          <AnimatePresence mode="wait" initial={false}>
            {activeMode === "design" && (
              <>
                <motion.div
                  key="sep-1"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={slideVariants}
                  layout
                  style={{ overflow: "visible" }}
                >
                  <div className="w-px h-10 bg-gradient-to-b from-transparent via-purple-500 to-transparent" />
                </motion.div>

                <motion.div
                  key="palette"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={slideVariants}
                  layout
                  style={{ overflow: "visible" }}
                >
                  <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 border border-slate-700">
                    <Palette size={18} />
                    <span className="text-sm font-medium">Colors</span>
                  </button>
                </motion.div>

                <motion.div
                  key="typography"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={slideVariants}
                  layout
                  style={{ overflow: "visible" }}
                >
                  <button className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 border border-slate-700">
                    <Type size={18} />
                    <span className="text-sm font-medium">Typography</span>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <div className="w-px h-10 bg-gradient-to-b from-transparent via-slate-700 to-transparent" />

          {/* Advanced Toggle */}
          <motion.button
            layout
            transition={layoutTransition.layout}
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
              showAdvanced
                ? "bg-purple-600 border-purple-500 text-white"
                : "bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
            }`}
          >
            Advanced
          </motion.button>

          <AnimatePresence mode="wait" initial={false}>
            {showAdvanced && (
              <>
                <motion.div
                  key="sep-2"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={slideVariants}
                  layout
                  style={{ overflow: "hidden" }}
                >
                  <div className="w-px h-10 bg-gradient-to-b from-transparent via-purple-500 to-transparent" />
                </motion.div>

                <motion.div
                  key="intensity-slider"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={slideVariants}
                  layout
                  style={{ overflow: "hidden" }}
                >
                  <div className="flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
                    <Zap size={18} className="text-purple-400" />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={intensity}
                      onChange={(e) => setIntensity(Number(e.target.value))}
                      className="w-32"
                    />
                    <span className="text-sm font-medium text-purple-300 min-w-[3ch]">
                      {intensity}
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  key="shape-selector"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={slideVariants}
                  layout
                  style={{ overflow: "hidden" }}
                >
                  <div className="flex gap-2 bg-slate-800 p-2 rounded-lg border border-slate-700">
                    <button className="p-2 hover:bg-slate-700 rounded">
                      <Box size={18} className="text-white" />
                    </button>
                    <button className="p-2 hover:bg-slate-700 rounded">
                      <Circle size={18} className="text-white" />
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <div className="w-px h-10 bg-gradient-to-b from-transparent via-slate-700 to-transparent" />

          {/* Settings */}
          <motion.div layout transition={layoutTransition.layout}>
            <button className="bg-slate-800 hover:bg-slate-700 text-white p-2.5 rounded-lg border border-slate-700">
              <Settings size={18} />
            </button>
          </motion.div>
        </motion.div>

       
      </div>
    </div>
  );
}
