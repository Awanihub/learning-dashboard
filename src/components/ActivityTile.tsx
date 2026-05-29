"use client";

import { motion } from "framer-motion";
import { Activity, Flame } from "lucide-react";

interface ActivityTileProps {
  title: string;
  description: string;
}

const cells = [
  0,1,2,3,4,2,1,0,3,4,
  2,1,0,4,3,2,1,0,2,3,
  4,1,0,2,3,4,2,1,0,3,
  2,4,1,0,3,2,1,4,0,2,
  3,1,4,2,0,3,2,1,4,0,
  2,3,1,0,4,2,3,1,0,2,
  4,3,2,1,0,2,3,4,1,0,
  2,1,3,4,0,2,1,4,3,0,
  2,3,1,4,0,2,1,3,4,0,
  1,2,3,4,0,1,2,3,4,0,
  2,1,4,3,0,2,1,3,4
];

const levelClasses = [
  "bg-white/5",
  "bg-blue-950",
  "bg-blue-800",
  "bg-blue-600",
  "bg-blue-400",
];

export default function ActivityTile({
  title,
  description,
}: ActivityTileProps) {
  return (
    <motion.section
      whileHover={{
        y: -5,
        scale: 1.02,
      }}
         initial={{
    opacity: 0,
    y: 30,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    delay: 0.3,
    duration: 0.15,
  }}
      className="
            relative overflow-hidden
            rounded-3xl
            border border-white/[0.07]
            bg-[#111926]
            p-6
            shadow-[0_0_25px_rgba(255,165,0,0.08)]
        "
    >

      <div className="absolute inset-0 bg-linear-to-br from-cyan-500/5 via-transparent to-orange-500/5" />

      <div className="absolute top-5 right-5 text-blue-400">
        <Flame className="w-6 h-6 animate-pulse" />
      </div>

      <div className="relative z-10">
        <h2 className="text-2xl font-bold text-white mb-2">
          {title}
        </h2>
        <p className="text-zinc-400 mb-6">
          {description}
        </p>

        <div
          className="grid gap-2 mb-6"
          style={{
            gridTemplateColumns:
              "repeat(17, minmax(0, 1fr))",
          }}
        >
          {cells.map((level, index) => (
            <motion.div
                key={index}
                initial={{
                    opacity: 0,
                    scale: 0,
                }}
                animate={{
                    opacity: 1,
                    scale: 1,
              }}
                transition={{
                    delay: index * 0.01,
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
              }}
              className={`
                w-3 h-3 md:w-4 md:h-4 rounded-sm
                ${levelClasses[level]}
              `}
            />
          ))}
        </div>

        
        <div
          className="
            inline-flex items-center gap-2
            rounded-full
            bg-orange-500/10
            border border-orange-400/20
            px-4 py-2
            text-orange-300
            text-xs
          "
        >
          <Activity className="w-4 h-4" />

          <span className="text-sm font-medium">
            Weekly Activity
          </span>
        </div>
      </div>
    </motion.section>
  );
}