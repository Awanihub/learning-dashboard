"use client";
import{motion} from "framer-motion";
import { Layers } from "lucide-react";

type CourseCardProps = {
    title: string;
    progress: number;
    color: string;
    index: number;
};
 
const colorMap: Record<string, string> = {
    blue: "bg-blue-400",
    purple: "bg-purple-400",
    red: "bg-red-400",
    orange: "bg-orange-400",
    pink: "bg-pink-400",    
    green: "bg-green-400",
    
};

const iconColorMap: Record<string, string> = {
    blue: "text-blue-400",
    purple: "text-purple-400",
    red: "text-red-400",
    orange: "text-orange-400",
    pink: "text-pink-400",
    green: "text-green-400",
    
};

export default function CourseCard({
    title, progress, color, index }: CourseCardProps) {
    return (
        <motion.article
                    initial={{
                opacity: 0,
                y: 30,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                delay: 0.8 + index * 0.15,
                duration: 0.15,
                type: "spring",
                stiffness: 120,
                 }}
            className="bg-[#111926] border border-white/[0.07] rounded-2xl shadow-md p-4"
            whileHover={{ scale: 1.02, border: "1px solid #0ea5e9" }}
            
        >
            <div className="mb-4">
                <Layers className={`${iconColorMap[color]}`} />
            </div>
            <h2 className="text-lg font-semibold mb-2">{title}</h2>
            <div className="w-full bg-gray-400 rounded-full h-4">
                <div
                    className={`${colorMap[color]} h-4 rounded-full`}
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">{progress}% completed</p>
        </motion.article>
    );
}
