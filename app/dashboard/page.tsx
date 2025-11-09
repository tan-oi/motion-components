export default function Dashboard() {
  return (
    <>
      <div className="flex items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-teal-600 min-h-screen">
        <div className="relative">
          <div className="absolute top-4 left-4 w-92 h-48 bg-gradient-to-r from-cyan-400 to-lime-300 rounded-2xl opacity-30 blur-sm"></div>
          <div className="absolute top-2 left-2 w-92 h-48 bg-gradient-to-r from-cyan-400 to-lime-300 rounded-2xl opacity-50 blur-sm"></div>

          <div
            className="rounded-xl p-6
         bg-gradient-to-r to-lime-400 from-cyan-400 w-92 flex gap-8
        backdrop-blur-[10px] justify-between flex-col shadow-[inset_-4px_0px_8px_0px_#9ae6b4]

        "
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))",
            }}
            
          >
            <div className="text-slate-800">
              <p className="text-md font-medium mb-1">Current Balance</p>
              <p className="text-3xl font-bold">$76,149.12</p>
            </div>
            
            <div className="flex gap-2 items-center justify-between">
              <div className="flex flex-col gap-1">
                <p className="text-xs font-base text-neutral-900">
                  Card Number
                </p>
                <p className="font-light font-mono text-sm">5679 ★★★★</p>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-xs">Exp.</p>
                <p className="text-sm font-mono">08/26</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// "use client";

// import { DollarSign, ChevronDown, ChevronRight } from "lucide-react";
// import { Manrope } from "next/font/google";
// import { motion, useMotionValue, useTransform } from "motion/react";

// const manrope = Manrope({
//   subsets: ["latin"],
//   weight: ["400", "700"],
// });
// export default function Dashboard() {
//   const x = useMotionValue(0.5);
//   const y = useMotionValue(0.5);

//   const rotateX = useTransform(y, [0, 1], [8, -8]);
//   const rotateY = useTransform(x, [0, 1], [-8, 8]);

//   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const offsetX = (e.clientX - rect.left) / rect.width;
//     const offsetY = (e.clientY - rect.top) / rect.height;
//     x.set(offsetX);
//     y.set(offsetY);
//   };

//   const handleMouseLeave = () => {
//     x.set(0.5);
//     y.set(0.5);
//   };

//   return (
//     <div
//       className={`${manrope.className} min-h-screen flex items-center justify-center bg-neutral-950 [perspective:1000px]`}
//     >
//       <motion.div
//         style={{ rotateX, rotateY }}
//         transition={{ type: "spring", stiffness: 200, damping: 25 }}
//         className="max-w-xs w-full relative [transform-style:preserve-3d]"
//         onMouseMove={handleMouseMove}
//         onMouseLeave={handleMouseLeave}
//       >
//         <motion.div
//           whileHover={{
//             translateY: "-12px",
//             opacity: "85%",
//             rotateZ: "2deg",
//           }}
//           transition={{
//             duration: 0.5,
//             ease: "easeInOut",
//           }}
//           className="absolute mx-auto rounded-2xl -top-7 right-0 left-0 h-56 bg-gradient-to-br from-orange-500 to-red-500 w-7/8"
//         >
//           <div className="grid grid-cols-2 gap-1 w-fit pt-4 px-4">
//             <div className="w-2 h-2 rounded-full bg-neutral-950"></div>
//             <div className="w-2 h-2 rounded-full bg-neutral-950"></div>
//             <div className="w-2 h-2 rounded-full bg-neutral-950"></div>
//             <div className="w-2 h-2 rounded-full bg-neutral-950"></div>
//           </div>
//         </motion.div>

//         <motion.div
//           whileHover={{
//             translateY: "-8px",
//             backdropFilter: "18px",
//             opacity: "90",
//           }}
//           transition={{ duration: 0.5 }}
//           className="absolute top-8 left-0 bg-white/20 border-white/30 backdrop-blur-xl h-28 shadow-lg rounded-2xl w-full flex justify-between items-center px-3"
//         >
//           <div className="flex gap-2">
//             <div className="flex gap-2 items-center">
//               <div className="bg-slate-900 p-2 rounded-full">
//                 <DollarSign className="size-5" stroke="white" />
//               </div>

//               <div className="flex flex-col">
//                 <p className="text-md text-neutral-900 font-bold">
//                   USD Balance
//                 </p>
//                 <p className="flex text-sm items-center gap-1 tracking-tighter text-neutral-900">
//                   <span>{"•".repeat(4)}</span>
//                   <span>{"•".repeat(4)}</span>
//                   <span>9382</span>
//                 </p>
//               </div>
//             </div>
//           </div>
//           <div className="text-md text-slate-800 tracking-wide px-1 font-mono">
//             $3421.99
//           </div>
//         </motion.div>

//         <div className="relative top-28 bg-gray-300 text-slate-600 h-56 rounded-2xl flex flex-col gap-4 px-5 py-4">
//           <div className="flex flex-col gap-6">
//             <div className="flex justify-between items-center">
//               <div className="flex items-center bg-neutral-950/80 rounded-2xl p-2">
//                 <span className="text-gray-50 text-sm tracking-wider">USD</span>
//                 <ChevronDown className="size-4 text-gray-50" />
//               </div>

//               <p className="font-mono font-light text-md">$3421.99</p>
//             </div>

//             <div className="flex gap-2">
//               <p className="text-slate-600 text-2xl">$</p>

//               <input
//                 type="text"
//                 pattern="[0-9]*"
//                 className="text-2xl text-neutral-800 font-extrabold appearance-none caret-black
//                 placeholder-transparent border-none bg-transparent p-0 m-0 outline-none underline"
//               />
//             </div>

//             <div className="flex flex-col gap-5">
//               <motion.button
//                 whileHover={{
//                   translateY: -2,
//                   boxShadow: "0 10px 15px rgba(0, 0, 0, 0.3)",
//                 }}
//                 whileTap={{ y: 0 }}
//                 transition={{ type: "spring", stiffness: 400, damping: 25 }}
//                 className="group w-full h-10 rounded-xl bg-neutral-900 text-gray-200 flex justify-center items-center gap-2 cursor-pointer hover:text-gray-400"
//               >
//                 <p>Pay Now</p>
//                 <ChevronRight className="size-5" />
//               </motion.button>

//               <div className="flex justify-between items-center">
//                 <p className="text-sm text-green-700 flex gap-[3px] items-center">
//                   <span className="w-2 h-2 rounded-full bg-green-700"></span>
//                   <span>Secure</span>
//                 </p>

//                 <p className="text-sm text-blue-500 flex gap-[3px] items-center">
//                   <span className="w-2 h-2 rounded-full bg-blue-500"></span>
//                   <span>Instant</span>
//                 </p>

//                 <p className="text-sm text-purple-700 flex gap-[3px] items-center">
//                   <span className="w-2 h-2 rounded-full bg-purple-700"></span>
//                   <span>Protected</span>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// }
