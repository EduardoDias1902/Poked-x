"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

import { HTMLMotionProps } from "framer-motion"

interface PokemonTypeBadgeProps extends HTMLMotionProps<"div"> {
  type: string
}

export function PokemonTypeBadge({ type, className, ...props }: PokemonTypeBadgeProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={cn(
        "rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white border border-white/20 backdrop-blur-md",
        className
      )}
      style={{
        backgroundColor: `var(--color-type-${type.toLowerCase()})`,
        boxShadow: `0 0 12px var(--color-type-${type.toLowerCase()})`,
      }}
      {...props}
    >
      {type}
    </motion.div>
  )
}
