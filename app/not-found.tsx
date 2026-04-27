"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-zzz-bg-light dark:bg-zzz-bg-dark text-zzz-text-light dark:text-zzz-text-dark transition-colors duration-300 relative font-sans flex flex-col items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-40 pointer-events-none z-0"></div>

      <ThemeToggle />

      <div className="relative z-10 p-6 max-w-2xl w-full text-center">
        {/* Animated Error Glitch Effect */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 relative inline-block"
        >
          {/* เงาสีชมพูนีออนสไตล์ Error */}
          <div className="absolute inset-0 bg-zzz-neon-pink blur-2xl opacity-20 dark:opacity-40 rounded-full"></div>

          <h1 className="text-8xl md:text-9xl font-black italic tracking-tighter text-zzz-neon-pink relative z-10 drop-shadow-md">
            404
          </h1>
        </motion.div>

        {/* Error Message Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="bg-zzz-panel-light dark:bg-zzz-panel-dark border-4 border-zzz-border-light dark:border-zzz-border-dark p-8 shadow-[-8px_8px_0_#ee4266] mb-10 transform -skew-x-2"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-zzz-neon-pink text-2xl font-bold">⚠</span>
            <h2 className="text-2xl md:text-3xl font-bold font-mono tracking-wide transform skew-x-2">
              DATA CORRUPTED
            </h2>
          </div>

          <div className="w-full h-1 bg-warning-tape mb-4 transform skew-x-2"></div>

          <p className="text-slate-600 dark:text-slate-400 font-mono text-sm md:text-base leading-relaxed transform skew-x-2">
            [ SYS_ERROR ] - DIRECTORY NOT FOUND.
            <br />
            ดูเหมือนว่าไฟล์ที่คุณกำลังตามหาจะถูกลบ
            หรือเส้นทางนี้ไม่ได้อยู่ในสาระบบของ KODANG-CODE
          </p>
        </motion.div>

        {/* Return Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "-6px 6px 0 #d6f633" }}
              whileTap={{ scale: 0.95 }}
              className="font-mono font-bold text-lg bg-zzz-text-light dark:bg-zzz-text-dark text-zzz-bg-light dark:text-zzz-bg-dark px-8 py-4 uppercase transition-all duration-200 flex items-center justify-center gap-3 mx-auto"
            >
              <span className="text-zzz-neon-green">{"<"}</span>
              RETURN TO KODANG
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
