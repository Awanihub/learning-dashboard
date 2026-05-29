"use client";

import { motion } from "framer-motion";
import { Flame, Trophy, BookOpen } from "lucide-react";

interface HeroTileProps {
  title: string;
  description: string;
}

export default function HeroTile({
  title,
  description,
}: HeroTileProps) {
  return (
    <motion.section
      
  initial={{
    opacity: 0,
    y: 30,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    duration: 0.15,
  }}

      whileHover={{
        y: -4,
      }}
      className="
    relative overflow-hidden
    rounded-3xl
    border border-white/[0.07]
    bg-[#0f172a]/0.2
        p-8
        shadow-[0_0_30px_rgba(49,120,236,0.05)]
      "
    >
      
      <div className="absolute inset-0 bg-linear-to-br from-violet-900 via-transparent to-violet-800/10" />

      <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-300/10 blur-3xl rounded-full" />

      
      <div className="relative z-10">

       
        <h1 className="text-2xl md:text-4xl font-bold text-white mb-3">
          {title} 👋
        </h1>

       
        <p className="text-zinc-400 text-sm md:text-lg mb-8">
          {description} 🔥
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

          <div
            className="
              flex items-center gap-3
              rounded-2xl
              border border-orange-400/10
              bg-orange-500/10
              px-5 py-4
            "
          >
            <Flame className="w-5 h-5 text-orange-400" />

            <div>
              <p className="text-white font-semibold">
                12 Days
              </p>

              <p className="text-xs text-zinc-400">
                Current Streak
              </p>
            </div>
          </div>

          {/* XP */}
          <div
            className="
              flex items-center gap-3
              rounded-2xl
              border border-violet-400/10
              bg-violet-500/10
              px-5 py-4
            "
          >
            <Trophy className="w-5 h-5 text-violet-400" />

            <div>
              <p className="text-white font-semibold">
                2,450 XP
              </p>

              <p className="text-xs text-zinc-400">
                Total XP
              </p>
            </div>
          </div>

          <div
            className="
              flex items-center gap-3
              rounded-2xl
              border border-cyan-400/10
              bg-cyan-500/10
              px-5 py-4
            "
          >
            <BookOpen className="w-5 h-5 text-cyan-400" />

            <div>
              <p className="text-white font-semibold">
                4 Active
              </p>

              <p className="text-xs text-zinc-400">
                Courses
              </p>
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
}