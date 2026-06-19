import { create } from "zustand"
import { PokemonDetail } from "@/types/pokemon"
import { fetchPokemonList, fetchPokemonDetail } from "@/lib/pokeapi"

export const GENERATIONS = [
  { id: 1, name: "Gen 1 (Kanto)", offset: 0, limit: 151 },
  { id: 2, name: "Gen 2 (Johto)", offset: 151, limit: 100 },
  { id: 3, name: "Gen 3 (Hoenn)", offset: 251, limit: 135 },
  { id: 4, name: "Gen 4 (Sinnoh)", offset: 386, limit: 107 },
  { id: 5, name: "Gen 5 (Unova)", offset: 493, limit: 156 },
  { id: 6, name: "Gen 6 (Kalos)", offset: 649, limit: 72 },
  { id: 7, name: "Gen 7 (Alola)", offset: 721, limit: 88 },
  { id: 8, name: "Gen 8 (Galar)", offset: 809, limit: 96 },
  { id: 9, name: "Gen 9 (Paldea)", offset: 905, limit: 120 },
]

interface PokedexState {
  pokemons: PokemonDetail[]
  loading: boolean
  hasMore: boolean
  currentOffset: number
  searchQuery: string
  selectedPokemon: PokemonDetail | null
  activeGeneration: number
  
  setSearchQuery: (query: string) => void
  setSelectedPokemon: (pokemon: PokemonDetail | null) => void
  setGeneration: (genId: number) => Promise<void>
  loadInitial: (force?: boolean) => Promise<void>
  loadMore: () => Promise<void>
}

export const usePokedex = create<PokedexState>((set, get) => ({
  pokemons: [],
  loading: false,
  hasMore: true,
  currentOffset: 0,
  searchQuery: "",
  selectedPokemon: null,
  activeGeneration: 1,
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedPokemon: (pokemon) => set({ selectedPokemon: pokemon }),
  
  setGeneration: async (genId) => {
    const { loading, activeGeneration } = get()
    if (loading || activeGeneration === genId) return
    
    const gen = GENERATIONS.find(g => g.id === genId) || GENERATIONS[0]
    
    set({ 
      activeGeneration: genId, 
      pokemons: [], 
      currentOffset: gen.offset,
      hasMore: true
    })
    
    await get().loadInitial(true)
  },
  
  loadInitial: async (force = false) => {
    if (!force && get().pokemons.length > 0) return 
    const { activeGeneration } = get()
    const gen = GENERATIONS.find(g => g.id === activeGeneration)!
    
    set({ loading: true, currentOffset: gen.offset })
    try {
      const fetchLimit = Math.min(20, gen.limit)
      const list = await fetchPokemonList(fetchLimit, gen.offset)
      const details = await Promise.all(
        list.results.map((p) => fetchPokemonDetail(p.name))
      )
      
      const newOffset = gen.offset + fetchLimit
      set({ 
        pokemons: details, 
        currentOffset: newOffset, 
        loading: false, 
        hasMore: newOffset < (gen.offset + gen.limit)
      })
    } catch (e) {
      set({ loading: false })
    }
  },
  
  loadMore: async () => {
    const { currentOffset, loading, hasMore, pokemons, activeGeneration } = get()
    if (loading || !hasMore) return
    
    const gen = GENERATIONS.find(g => g.id === activeGeneration)!
    
    set({ loading: true })
    try {
      const maxRemaining = (gen.offset + gen.limit) - currentOffset
      const fetchLimit = Math.min(20, maxRemaining)
      
      const list = await fetchPokemonList(fetchLimit, currentOffset)
      const details = await Promise.all(
        list.results.map((p) => fetchPokemonDetail(p.name))
      )
      
      const newOffset = currentOffset + fetchLimit
      set({ 
        pokemons: [...pokemons, ...details], 
        currentOffset: newOffset, 
        loading: false, 
        hasMore: newOffset < (gen.offset + gen.limit)
      })
    } catch (e) {
      set({ loading: false })
    }
  }
}))
