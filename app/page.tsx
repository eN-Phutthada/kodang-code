"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";
import { projectsData } from "@/data/projects";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.2 },
  },
};

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentTime, setCurrentTime] = useState<string>("INITIALIZING...");
  const [mounted, setMounted] = useState(false);

  // นาฬิกา Real-time
  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", { hour12: false }) +
          " // " +
          now.toLocaleDateString("en-GB"),
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const categories = useMemo(() => {
    const types = projectsData.map((p) => p.type);
    return ["ALL", ...Array.from(new Set(types))];
  }, []);

  const filteredProjects = useMemo(() => {
    return projectsData.filter((p) => {
      const matchFilter = activeFilter === "ALL" || p.type === activeFilter;
      const matchSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.tech &&
          p.tech.some((t) =>
            t.toLowerCase().includes(searchQuery.toLowerCase()),
          ));

      return matchFilter && matchSearch;
    });
  }, [activeFilter, searchQuery]);

  // ฟังก์ชันคลิกที่ Tech Tag เพื่อทำการค้นหาอัตโนมัติ
  const handleTechClick = (tech: string) => {
    setSearchQuery(tech);
    setActiveFilter("ALL"); // เคลียร์ Filter หมวดหมู่ เพื่อให้ค้นหาเจอในทุกหมวด
    window.scrollTo({ top: 0, behavior: "smooth" }); // เลื่อนจอกลับขึ้นไปด้านบน
  };

  // ประมวลผลสถานะของระบบตามข้อมูลที่เจอ
  const isDataFound = filteredProjects.length > 0;
  const systemStatus = isDataFound ? "SYS: ONLINE" : "SYS: ERROR";
  const systemColor = isDataFound
    ? "bg-zzz-neon-green text-black"
    : "bg-zzz-neon-pink text-white";

  return (
    <main className="min-h-screen bg-zzz-bg-light dark:bg-zzz-bg-dark text-zzz-text-light dark:text-zzz-text-dark transition-colors duration-300 relative font-sans flex flex-col">
      <div className="absolute inset-0 pattern-dots opacity-40 pointer-events-none z-0"></div>

      <ThemeToggle />

      <div className="relative z-10 p-6 md:p-12 max-w-6xl mx-auto w-full flex-grow flex flex-col">
        {/* --- HEADER --- */}
        <motion.header
          className="mb-10 flex flex-col md:flex-row gap-6 justify-between items-start md:items-end border-b-2 border-zzz-border-light dark:border-zzz-border-dark pb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="inline-block border-2 border-zzz-border-light dark:border-zzz-border-dark bg-zzz-panel-light dark:bg-zzz-panel-dark p-4 shadow-[-6px_6px_0_#d6f633] mb-4 transform -skew-x-3">
              <h1 className="text-4xl md:text-6xl font-black tracking-tight transform skew-x-3 uppercase m-0">
                <span className="text-zzz-text-light dark:text-zzz-text-dark">
                  KODANG
                </span>
                <span className="text-zzz-bg-dark bg-zzz-neon-green px-2 ml-2">
                  CODE
                </span>
              </h1>
            </div>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-medium max-w-xl">
              โกดังเก็บโพรโทไทป์และโปรเจกต์ทดลองพัฒนา
            </p>

            <div className="mt-4 flex gap-4 font-mono text-sm">
              <Link
                href="https://github.com/eN-Phutthada"
                target="_blank"
                className="hover:text-zzz-neon-green transition-colors border-b border-dashed border-current pb-0.5"
              >
                [ GitHub ]
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-2 font-mono text-xs md:text-sm text-right">
            {/* สถานะระบบเปลี่ยนสีได้ตามการค้นหา */}
            <span
              className={`${systemColor} px-3 py-1 font-bold flex items-center justify-end gap-2 shadow-sm transition-colors duration-300`}
            >
              <span
                className={`w-2 h-2 rounded-full animate-pulse ${isDataFound ? "bg-black" : "bg-white"}`}
              ></span>
              {systemStatus}
            </span>
            {/* บอกจำนวนข้อมูลที่กำลังแสดงเปรียบเทียบกับทั้งหมด */}
            <span className="border border-zzz-border-light dark:border-zzz-border-dark text-slate-500 px-3 py-1">
              SHOWING: {filteredProjects.length} / {projectsData.length}
            </span>
            <span className="text-slate-400">
              {mounted ? currentTime : "INITIALIZING..."}
            </span>
          </div>
        </motion.header>

        {/* --- CONTROLS --- */}
        <motion.div
          className="mb-10 flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex flex-wrap gap-2 font-mono text-sm">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 border-2 transition-all duration-200 font-bold uppercase ${
                  activeFilter === category
                    ? "border-zzz-neon-green bg-zzz-neon-green text-black shadow-[-3px_3px_0_rgba(214,246,51,0.4)]"
                    : "border-zzz-border-light dark:border-zzz-border-dark text-slate-500 hover:border-slate-400 dark:hover:border-slate-500 hover:text-current"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="w-full lg:w-72 relative font-mono group">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold group-focus-within:text-zzz-neon-green transition-colors">
              {">"}
            </span>
            <input
              type="text"
              placeholder="SEARCH_DATA..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zzz-panel-light dark:bg-zzz-panel-dark border-2 border-zzz-border-light dark:border-zzz-border-dark py-2 pl-8 pr-8 text-sm focus:outline-none focus:border-zzz-neon-green focus:shadow-[-3px_3px_0_rgba(214,246,51,0.4)] transition-all placeholder:text-slate-500 text-zzz-text-light dark:text-zzz-text-dark"
            />
            {/* ปุ่มเคลียร์ค้นหา (โชว์เมื่อมีการพิมพ์) */}
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-zzz-neon-pink font-bold"
              >
                X
              </button>
            )}
          </div>
        </motion.div>

        {/* --- PROJECTS GRID --- */}
        <section className="flex-grow">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project.id}
                  variants={cardVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  whileHover={{ y: -6 }}
                  className={`group bg-zzz-panel-light dark:bg-zzz-panel-dark flex flex-col border-2 border-zzz-border-light dark:border-zzz-border-dark transition-shadow duration-300 ${project.shadowColor}`}
                >
                  <div className="h-2 w-full bg-warning-tape"></div>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-mono text-slate-400 text-sm">
                        {project.id}
                      </span>
                      <span
                        className={`font-mono font-bold border px-2 py-0.5 text-xs ${project.neonColor}`}
                      >
                        {project.type}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-zzz-neon-green transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack Tags กลายเป็นปุ่มค้นหา */}
                    {project.tech && (
                      <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                        {project.tech.map((tech) => (
                          <button
                            key={tech}
                            onClick={() => handleTechClick(tech)}
                            className="font-mono text-[10px] uppercase border border-slate-300 dark:border-slate-700 text-slate-500 px-2 py-1 rounded-sm bg-slate-100 dark:bg-slate-800/50 hover:bg-zzz-neon-cyan hover:text-black hover:border-zzz-neon-cyan transition-colors cursor-pointer"
                            title={`ค้นหาโปรเจกต์ที่ใช้ ${tech}`}
                          >
                            {tech}
                          </button>
                        ))}
                      </div>
                    )}

                    <Link
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`block w-full ${!project.tech && "mt-auto"}`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full text-center bg-zzz-text-light dark:bg-zzz-text-dark text-zzz-bg-light dark:text-zzz-bg-dark font-bold py-3 text-sm hover:bg-zzz-neon-green hover:text-black transition-colors duration-200 cursor-pointer flex justify-center items-center gap-2"
                      >
                        เปิดดูโปรเจกต์
                        <span className="font-mono text-xs opacity-70">
                          {"->"}
                        </span>
                      </motion.div>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State / Not Found */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-24 font-mono text-slate-500 flex flex-col items-center justify-center border-2 border-dashed border-zzz-neon-pink/50 m-4 bg-zzz-neon-pink/5"
            >
              <span className="text-4xl mb-4 text-zzz-neon-pink block">⚠</span>
              <p className="font-bold text-lg text-zzz-neon-pink mb-2">
                SYS_ERROR: NO DATA MATCHED
              </p>
              <p className="text-sm">
                ไม่พบโปรเจกต์ที่ตรงกับ:{" "}
                <span className="text-current font-bold">"{searchQuery}"</span>
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("ALL");
                }}
                className="mt-6 border border-zzz-neon-pink text-zzz-neon-pink px-4 py-2 hover:bg-zzz-neon-pink hover:text-white transition-colors uppercase font-bold text-xs shadow-sm"
              >
                [ FLUSH_QUERY_CACHE ]
              </button>
            </motion.div>
          )}
        </section>
      </div>

      {/* --- FOOTER --- */}
      <motion.footer
        className="w-full text-center py-6 font-mono text-slate-400 text-xs border-t border-zzz-border-light dark:border-zzz-border-dark flex flex-col justify-center items-center gap-2 bg-zzz-bg-light dark:bg-zzz-bg-dark relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <p>KODANG-CODE &copy; 2026. ALL RIGHTS RESERVED.</p>
        <p className="opacity-60">AUTH_USER: eN-Phutthada</p>
      </motion.footer>
    </main>
  );
}
