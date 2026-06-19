"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PokemonDetail } from "@/types/pokemon"
import { GlassCard } from "./ui/glass-card"
import { PokemonTypeBadge } from "./ui/pokemon-type-badge"
import { MagneticButton } from "./ui/magnetic-button"
import { X, Volume2 } from "lucide-react"
import Image from "next/image"

export function PokemonDetails({ pokemon, onClose }: { pokemon: PokemonDetail, onClose: () => void }) {
  const primaryType = pokemon.types[0]?.type.name || "normal"
  const [activeTab, setActiveTab] = useState<"stats" | "abilities">("stats")

  const playCry = () => {
    if (pokemon.cries?.latest) {
      const audio = new Audio(pokemon.cries.latest)
      audio.volume = 0.5
      audio.play()
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={onClose} />
      
      <motion.div
        layoutId={`pokemon-card-${pokemon.id}`}
        className="w-full max-w-5xl relative z-10 h-[90vh] sm:h-[700px] flex flex-col sm:flex-row overflow-hidden rounded-[2rem] shadow-[0_0_50px_rgba(220,10,45,0.2)]"
      >
        <GlassCard className="w-full h-full p-0 flex flex-col sm:flex-row border-4 border-pokedex-red/40 bg-black/80">
          {/* Left Side: Image and Basic Info */}
          <motion.div 
            layoutId={`pokemon-bg-${pokemon.id}`}
            className="w-full sm:w-5/12 p-8 flex flex-col items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: `var(--color-type-${primaryType})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            <button 
              onClick={onClose}
              className="absolute top-6 left-6 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors z-20 sm:hidden"
            >
              <X size={24} />
            </button>
            
            <motion.div layoutId={`pokemon-image-${pokemon.id}`} className="relative w-64 h-64 sm:w-80 sm:h-80 z-10 drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]">
              <Image 
                src={pokemon.sprites.other["official-artwork"].front_default || ""} 
                alt={pokemon.name}
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-contain"
                priority
              />
            </motion.div>
            
            <motion.h1 
              layoutId={`pokemon-name-${pokemon.id}`}
              className="text-4xl sm:text-5xl font-black text-white capitalize mt-8 z-10 drop-shadow-lg"
            >
              {pokemon.name}
            </motion.h1>

            <motion.div layoutId={`pokemon-types-${pokemon.id}`} className="flex gap-3 mt-6 z-10">
              {pokemon.types.map(t => (
                <PokemonTypeBadge key={t.type.name} type={t.type.name} className="text-sm px-4 py-1.5" />
              ))}
            </motion.div>
            
            {pokemon.cries?.latest && (
              <MagneticButton variant="primary" className="mt-8 gap-2 z-10" onClick={playCry}>
                <Volume2 size={20} />
                Play Cry
              </MagneticButton>
            )}
          </motion.div>

          {/* Right Side: Details Tabs */}
          <div className="w-full sm:w-7/12 p-8 sm:p-12 flex flex-col relative z-10">
            <div className="justify-end hidden sm:flex">
              <button 
                onClick={onClose}
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="flex gap-8 mt-8 sm:mt-0 border-b border-white/10 pb-4">
              <button 
                onClick={() => setActiveTab("stats")}
                className={`text-xl font-bold transition-all ${activeTab === "stats" ? "text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" : "text-white/40 hover:text-white/70"}`}
              >
                Stats
              </button>
              <button 
                onClick={() => setActiveTab("abilities")}
                className={`text-xl font-bold transition-all ${activeTab === "abilities" ? "text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" : "text-white/40 hover:text-white/70"}`}
              >
                Abilities
              </button>
            </div>

            <div className="mt-8 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence mode="wait">
                {activeTab === "stats" && (
                  <motion.div 
                    key="stats"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col gap-6"
                  >
                    {pokemon.stats.map(s => (
                      <div key={s.stat.name} className="flex items-center gap-4">
                        <span className="w-36 text-white/60 capitalize font-medium text-lg">{s.stat.name.replace('-', ' ')}</span>
                        <span className="w-10 text-white font-bold text-lg">{s.base_stat}</span>
                        <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, s.base_stat)}%` }}
                            transition={{ duration: 1, delay: 0.2, type: "spring" }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: 'var(--pokedex-green)', boxShadow: '0 0 10px var(--pokedex-green)' }}
                          />
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
                {activeTab === "abilities" && (
                  <motion.div 
                    key="abilities"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col gap-6"
                  >
                    {pokemon.abilities.map(a => (
                      <GlassCard key={a.ability.name} className="p-6 bg-white/5 border-white/10">
                        <h3 className="text-2xl font-bold text-white capitalize">{a.ability.name.replace('-', ' ')}</h3>
                        <p className="text-white/50 text-base mt-2">{a.is_hidden ? "Hidden Ability" : "Standard Ability"}</p>
                      </GlassCard>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
