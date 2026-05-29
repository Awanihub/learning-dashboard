"use client";
import { motion } from "framer-motion";
import ActivityTile from "./ActivityTile";
import CourseCard from "./CourseCard";
import HeroTile from "./HeroTile";


export default function BentoGrid({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {children}
        </motion.div>
    );
}