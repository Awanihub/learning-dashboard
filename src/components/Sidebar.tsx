"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Home,
  BookOpen,
  BarChart3,
  Settings,
  Menu,
  X,
} from "lucide-react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      icon: Home,
      label: "Home",
    },
    {
      icon: BookOpen,
      label: "Courses",
    },
    {
      icon: BarChart3,
      label: "Analytics",
    },
    {
      icon: Settings,
      label: "Settings",
    },
  ];

  return (
    <>
      
      <button
        onClick={() => setIsOpen(true)}
        className="
          md:hidden
          fixed
          top-4
          left-4
          z-50
          p-2
        "
      >
        <Menu className="w-6 h-6 text-white" />
      </button>

      {/* Desktop view */}
      <motion.aside
        initial={{
          opacity: 0,
          x: -20,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 0.6,
          type: "spring",
          stiffness: 120,
        }}
        className="
          hidden md:flex
          flex-col
          relative
          w-72
          min-h-screen
          m-4
          rounded-3xl
          border border-zinc-800
          bg-zinc-950/80
          backdrop-blur-xl
          overflow-hidden
          shadow-[0_0_30px_rgba(49,120,236,0.05)]
        "
      >
        <SidebarContent menuItems={menuItems} />
      </motion.aside>

      {/* MobileView */}
      <AnimatePresence>
        {isOpen && (
          <>
            /* Menu Overlay */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="
                md:hidden
                fixed
                inset-0
                bg-black/60
                backdrop-blur-sm
                z-40
              "
            />

            
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 25,
              }}
              className="
                md:hidden
                fixed
                top-0
                left-0
                h-screen
                w-72
                bg-zinc-950
                border-r border-zinc-800
                z-50
                overflow-hidden
              "
            >
              <button
                onClick={() => setIsOpen(false)}
                className="
                  absolute
                  top-5
                  right-5
                "
              >
                <X className="w-6 h-6 text-cyan-400" />
              </button>

              <SidebarContent menuItems={menuItems} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function SidebarContent({
  menuItems,
}: {
  menuItems: {
    icon: React.ElementType;
    label: string;
  }[];
}) {
  return (
    <>
      
      <div className="absolute inset-0 pointer-events-none bg-linear-to-br from-blue-900/20 via-transparent to-cyan-500/10" />
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-300/10 blur-3xl rounded-full" />

      <div className="p-6">
        <h1 className="text-2xl font-bold text-cyan-400">
          Learning Dashboard
        </h1>
      </div>
      
      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.label}>
                <a
                  href="#"
                  className="
                    flex
                    items-center
                    gap-3
                    p-3
                    rounded-xl
                    text-zinc-400
                    hover:bg-cyan-500/10
                    hover:border
                    hover:border-cyan-400/20
                    hover:text-cyan-300
                    hover:-translate-y-1
                    transition-all
                    duration-300
                  "
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}