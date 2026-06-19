"use client"

import { motion } from "framer-motion"

export function Loader() {
  return (
    <div className="flex w-full items-center justify-center p-8">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        className="relative h-16 w-16"
      >
        {/* Outer glowing ring */}
        <div className="absolute inset-0 rounded-full border-[3px] border-white/10 border-t-white shadow-[0_0_20px_rgba(255,255,255,0.4)]" />
        
        {/* Middle line */}
        <div className="absolute top-1/2 h-[2px] w-full -translate-y-1/2 bg-white/30" />
        
        {/* Center button */}
        <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2px] border-white/30 bg-background shadow-[0_0_10px_rgba(255,255,255,0.5)] flex items-center justify-center">
           <motion.div 
             animate={{ scale: [1, 1.2, 1] }}
             transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
             className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_5px_#fff]" 
           />
        </div>
      </motion.div>
    </div>
  )
}
