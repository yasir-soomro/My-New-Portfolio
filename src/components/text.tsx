
// "use client";
// import { motion } from "framer-motion";

// export default function TextEffect() {
//   return (
//     <div className="flex flex-col items-center text-center gap-2">
//       <motion.h1
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: 20 }}
//         transition={{ duration: 0.8 }}
//         className="text-4xl font-bold text-teal-500"
//       >
//         Hey
//       </motion.h1>

//       <motion.p
//         initial={{ opacity: 0, x: -30 }}
//         animate={{ opacity: 1, x: 0 }}
//         exit={{ opacity: 0, x: 30 }}
//         transition={{ delay: 0.3, duration: 0.8 }}
//         className="text-lg text-gray-700 dark:text-gray-300"
//       >
//         I&apos;m Muhammad
//       </motion.p>

//       <motion.p
//         initial={{ opacity: 0, x: 30 }}
//         animate={{ opacity: 1, x: 0 }}
//         exit={{ opacity: 0, x: -30 }}
//         transition={{ delay: 0.6, duration: 0.8 }}
//         className="text-lg font-semibold text-indigo-600"
//       >
//         Full Stack + AI Developer
//       </motion.p>
//     </div>
//   );
// }

"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const texts = ["Hey", "I'm Muhammad Afzal", "Full Stack + AI Developer"];

export default function TextEffect() {
  const [index, setIndex] = useState(0);

  // Auto change text
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 2500); // stays 2.5s before changing
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center h-20 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.h1
          key={index}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-teal-500"
        >
          {texts[index]}
        </motion.h1>
      </AnimatePresence>
    </div>
  );
}

