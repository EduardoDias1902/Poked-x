import { PokemonDetail, PokemonListResponse } from "@/types/pokemon"

const API_BASE = "https://pokeapi.co/api/v2"

export async function fetchPokemonList(limit = 20, offset = 0): Promise<PokemonListResponse> {
  const res = await fetch(`${API_BASE}/pokemon?limit=${limit}&offset=${offset}`)
  if (!res.ok) throw new Error("Failed to fetch pokemon list")
  return res.json()
}

export async function fetchPokemonDetail(nameOrId: string | number): Promise<PokemonDetail> {
  const res = await fetch(`${API_BASE}/pokemon/${nameOrId}`)
  if (!res.ok) throw new Error("Failed to fetch pokemon detail")
  return res.json()
}

export async function fetchEvolutionChain(speciesUrl: string) {
  const speciesRes = await fetch(speciesUrl)
  if (!speciesRes.ok) throw new Error("Failed to fetch species")
  const speciesData = await speciesRes.json()
  
  const evolutionRes = await fetch(speciesData.evolution_chain.url)
  if (!evolutionRes.ok) throw new Error("Failed to fetch evolution chain")
  return evolutionRes.json()
}
