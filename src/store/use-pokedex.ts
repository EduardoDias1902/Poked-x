import { create } from "zustand"
import { PokemonDetail } from "@/types/pokemon"
import { fetchPokemonList, fetchPokemonDetail } from "@/lib/pokeapi"

interface PokedexState {
  pokemons: PokemonDetail[]
  loading: boolean
  hasMore: boolean
  offset: number
  searchQuery: string
  selectedPokemon: PokemonDetail | null
  
  setSearchQuery: (query: string) => void
  setSelectedPokemon: (pokemon: PokemonDetail | null) => void
  loadInitial: () => Promise<void>
  loadMore: () => Promise<void>
}

export const usePokedex = create<PokedexState>((set, get) => ({
  pokemons: [],
  loading: false,
  hasMore: true,
  offset: 0,
  searchQuery: "",
  selectedPokemon: null,
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedPokemon: (pokemon) => set({ selectedPokemon: pokemon }),
  
  loadInitial: async () => {
    if (get().pokemons.length > 0) return // Prevent double fetch
    set({ loading: true })
    try {
      const list = await fetchPokemonList(20, 0)
      const details = await Promise.all(
        list.results.map((p) => fetchPokemonDetail(p.name))
      )
      set({ pokemons: details, offset: 20, loading: false, hasMore: !!list.next })
    } catch (e) {
      set({ loading: false })
    }
  },
  
  loadMore: async () => {
    const { offset, loading, hasMore, pokemons } = get()
    if (loading || !hasMore) return
    
    set({ loading: true })
    try {
      const list = await fetchPokemonList(20, offset)
      const details = await Promise.all(
        list.results.map((p) => fetchPokemonDetail(p.name))
      )
      set({ 
        pokemons: [...pokemons, ...details], 
        offset: offset + 20, 
        loading: false, 
        hasMore: !!list.next 
      })
    } catch (e) {
      set({ loading: false })
    }
  }
}))
