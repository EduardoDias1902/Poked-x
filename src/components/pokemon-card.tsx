"use client"

import { motion, useMotionTemplate, useMotionValue } from "framer-motion"
import { PokemonDetail } from "@/types/pokemon"
import { GlassCard } from "./ui/glass-card"
import { PokemonTypeBadge } from "./ui/pokemon-type-badge"
import Image from "next/image"

export function PokemonCard({ pokemon, onClick, index }: { pokemon: PokemonDetail, onClick: () => void, index: number }) {
  const primaryType = pokemon.types[0]?.type.name || "normal"
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    const x = (clientX - left - width / 2) / 10
    const y = (clientY - top - height / 2) / 10
    mouseX.set(x)
    mouseY.set(y)
  }

  function handleMouseLeave() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      layoutId={`pokemon-card-${pokemon.id}`}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, type: "spring", stiffness: 100, damping: 20 }}
      className="cursor-pointer perspective-[1000px] w-full"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: useMotionTemplate`${mouseY}deg`,
        rotateY: useMotionTemplate`${mouseX}deg`,
        transformStyle: "preserve-3d"
      }}
    >
      <GlassCard className="relative overflow-hidden group h-[340px] flex flex-col items-center justify-end pb-8 pt-6 px-6 border border-white/10 hover:border-pokedex-red/50 hover:shadow-[0_0_30px_rgba(220,10,45,0.2)] transition-all duration-300">
        <motion.div 
          layoutId={`pokemon-bg-${pokemon.id}`}
          className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-40"
          style={{ backgroundColor: `var(--color-type-${primaryType})` }}
        />
        
        <span className="absolute top-4 left-4 text-white/30 font-mono text-xl font-bold">
          #{String(pokemon.id).padStart(3, '0')}
        </span>

        <motion.div layoutId={`pokemon-image-${pokemon.id}`} className="absolute top-8 w-40 h-40 z-10" style={{ transform: "translateZ(50px)" }}>
          <Image 
            src={pokemon.sprites.other["official-artwork"].front_default || ""} 
            alt={pokemon.name}
            fill
            sizes="(max-width: 768px) 100vw, 160px"
            className="object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-500"
          />
        </motion.div>

        <motion.h2 
          layoutId={`pokemon-name-${pokemon.id}`}
          className="mt-auto text-2xl font-bold capitalize text-white z-10"
          style={{ transform: "translateZ(30px)" }}
        >
          {pokemon.name}
        </motion.h2>

        <motion.div layoutId={`pokemon-types-${pokemon.id}`} className="flex gap-2 mt-4 z-10" style={{ transform: "translateZ(20px)" }}>
          {pokemon.types.map(t => (
            <PokemonTypeBadge key={t.type.name} type={t.type.name} />
          ))}
        </motion.div>
      </GlassCard>
    </motion.div>
  )
}
