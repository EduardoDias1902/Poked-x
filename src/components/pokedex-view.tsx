"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { usePokedex } from "@/store/use-pokedex"
import { Loader } from "@/components/ui/loader"
import { PokemonCard } from "./pokemon-card"
import { PokemonDetails } from "./pokemon-details"
import { Search, Menu } from "lucide-react"

export function PokedexView() {
  const { pokemons, loading, hasMore, loadInitial, loadMore, selectedPokemon, setSelectedPokemon, searchQuery } = usePokedex()
  
  useEffect(() => {
    loadInitial()
  }, [loadInitial])

  const filteredPokemons = pokemons.filter(p => p.name.includes(searchQuery.toLowerCase()))

  return (
    <div className="min-h-screen w-full relative bg-background">
      {/* Navbar holográfica */}
      <nav className="fixed top-0 w-full z-40 bg-background/50 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex justify-between items-center shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <h1 className="text-3xl font-black bg-gradient-to-r from-white via-white/80 to-white/50 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
          POKÉDEX
        </h1>
        <div className="flex gap-4">
          <button className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all">
            <Search className="w-5 h-5 text-white" />
          </button>
          <button className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all">
            <Menu className="w-5 h-5 text-white" />
          </button>
        </div>
      </nav>

      {/* Main Content - Floating Gallery */}
      <main className="pt-32 px-6 pb-24 max-w-[1600px] mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {!selectedPokemon ? (
            <motion.div 
              key="gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8"
            >
              {filteredPokemons.map((pokemon, idx) => (
                <PokemonCard 
                  key={pokemon.id} 
                  pokemon={pokemon} 
                  index={idx % 20}
                  onClick={() => setSelectedPokemon(pokemon)} 
                />
              ))}
              
              {loading && (
                <div className="col-span-full py-16 flex justify-center">
                  <Loader />
                </div>
              )}
              
              {hasMore && !loading && !searchQuery && (
                <div className="col-span-full flex justify-center py-16">
                  <button 
                    onClick={() => loadMore()}
                    className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold tracking-widest uppercase hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all"
                  >
                    Load More
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <PokemonDetails key="details" pokemon={selectedPokemon} onClose={() => setSelectedPokemon(null)} />
          )}
        </AnimatePresence>
      </main>
      
      {/* Background Glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#FF4D4D]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#00E5FF]/10 rounded-full blur-[150px] pointer-events-none" />
    </div>
  )
}
