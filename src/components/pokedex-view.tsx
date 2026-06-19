"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { usePokedex, GENERATIONS } from "@/store/use-pokedex"
import { Loader } from "@/components/ui/loader"
import { PokemonCard } from "./pokemon-card"
import { PokemonDetails } from "./pokemon-details"
import { Search, Menu } from "lucide-react"

export function PokedexView() {
  const { pokemons, loading, hasMore, loadInitial, loadMore, selectedPokemon, setSelectedPokemon, searchQuery, activeGeneration, setGeneration } = usePokedex()
  
  useEffect(() => {
    loadInitial()
  }, [loadInitial])

  const filteredPokemons = pokemons.filter(p => p.name.includes(searchQuery.toLowerCase()))

  return (
    <div className="min-h-screen w-full relative bg-background">
      {/* Pokédex Header */}
      <nav className="fixed top-0 w-full z-40 bg-pokedex-red/95 backdrop-blur-xl border-b-[8px] border-black/20 px-4 sm:px-8 py-4 flex justify-between items-center shadow-[0_10px_30px_rgba(220,10,45,0.3)] rounded-b-3xl">
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Main Blue Lens */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.5)] border-4 border-pokedex-red">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-pokedex-blue border-[3px] border-black/20 shadow-[inset_-4px_-4px_10px_rgba(0,0,0,0.4)] relative">
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/80 absolute top-2 left-2 blur-[1px]"></div>
            </div>
          </div>
          
          {/* Small Status Lights & Title */}
          <div className="flex flex-col gap-1 sm:gap-2 mb-2 sm:mb-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-pokedex-red border border-black/30 shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.3),_0_0_5px_rgba(220,10,45,0.8)]"></div>
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-pokedex-yellow border border-black/30 shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.3),_0_0_5px_rgba(255,204,0,0.8)]"></div>
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-pokedex-green border border-black/30 shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.3),_0_0_5px_rgba(77,173,91,0.8)]"></div>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white/90 tracking-widest drop-shadow-md">
              POKÉDEX
            </h1>
          </div>
        </div>

        <div className="flex gap-3 sm:gap-4">
          <button className="p-3 rounded-full bg-black/20 border border-white/10 hover:bg-black/30 text-white transition-all shadow-inner">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-3 rounded-full bg-black/20 border border-white/10 hover:bg-black/30 text-white transition-all shadow-inner">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Main Content - Floating Gallery */}
      <main className="pt-32 px-4 sm:px-6 pb-24 max-w-[1600px] mx-auto relative z-10">
        {!selectedPokemon && (
          <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-8 custom-scrollbar">
            {GENERATIONS.map(gen => (
              <button
                key={gen.id}
                onClick={() => setGeneration(gen.id)}
                className={`px-5 py-2 sm:px-6 sm:py-2.5 rounded-full whitespace-nowrap font-bold transition-all border ${
                  activeGeneration === gen.id 
                    ? "bg-pokedex-red border-pokedex-red text-white shadow-[0_0_15px_rgba(220,10,45,0.5)]" 
                    : "bg-black/20 border-white/10 text-white/50 hover:bg-black/40 hover:text-white hover:border-white/20"
                }`}
              >
                {gen.name}
              </button>
            ))}
          </div>
        )}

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
                    className="px-8 py-4 rounded-full bg-pokedex-blue/20 border border-pokedex-blue/50 text-pokedex-blue font-bold tracking-widest uppercase hover:bg-pokedex-blue/30 hover:shadow-[0_0_20px_rgba(40,170,253,0.3)] transition-all"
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
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-pokedex-red/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-pokedex-blue/10 rounded-full blur-[150px] pointer-events-none" />
    </div>
  )
}
