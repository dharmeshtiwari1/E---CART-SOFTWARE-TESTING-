"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  image: string
  category: string
  brand: string
  description: string
  discount?: number
  isNew?: boolean
  isBestseller?: boolean
  inStock: boolean
  tags: string[]
}

export interface SearchFilters {
  category: string
  priceRange: [number, number]
  rating: number
  brand: string
  inStock: boolean
  sortBy: "relevance" | "price_low" | "price_high" | "rating" | "newest"
}

interface SearchState {
  query: string
  filters: SearchFilters
  results: Product[]
  isLoading: boolean
  suggestions: string[]
}

const SearchContext = createContext<{
  state: SearchState
  setQuery: (query: string) => void
  setFilters: (filters: Partial<SearchFilters>) => void
  search: (query: string, filters?: Partial<SearchFilters>) => void
  clearSearch: () => void
} | null>(null)

// Mock product database
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones with Active Noise Cancellation",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviewCount: 1250,
    image: "/premium-wireless-headphones.png",
    category: "Electronics",
    brand: "AudioTech",
    description: "Experience premium audio quality with industry-leading noise cancellation",
    discount: 25,
    isBestseller: true,
    inStock: true,
    tags: ["wireless", "noise-cancellation", "bluetooth", "premium"],
  },
  {
    id: "2",
    name: "Smart Fitness Watch with Heart Rate Monitor",
    price: 199,
    rating: 4.6,
    reviewCount: 890,
    image: "/smart-fitness-watch.png",
    category: "Electronics",
    brand: "FitTech",
    description: "Track your fitness goals with advanced health monitoring",
    isNew: true,
    inStock: true,
    tags: ["fitness", "smartwatch", "health", "tracking"],
  },
  {
    id: "3",
    name: "Professional Camera Lens 50mm f/1.8",
    price: 449,
    originalPrice: 549,
    rating: 4.9,
    reviewCount: 456,
    image: "/professional-camera-lens.png",
    category: "Electronics",
    brand: "PhotoPro",
    description: "Professional grade lens for stunning photography",
    discount: 18,
    inStock: true,
    tags: ["camera", "lens", "photography", "professional"],
  },
  {
    id: "4",
    name: "Ergonomic Office Chair with Lumbar Support",
    price: 349,
    rating: 4.7,
    reviewCount: 678,
    image: "/ergonomic-office-chair.png",
    category: "Furniture",
    brand: "ComfortSeating",
    description: "Premium ergonomic chair for all-day comfort",
    isBestseller: true,
    inStock: true,
    tags: ["office", "chair", "ergonomic", "comfort"],
  },
  {
    id: "5",
    name: "Wireless Charging Pad for All Devices",
    price: 49,
    originalPrice: 69,
    rating: 4.4,
    reviewCount: 234,
    image: "/wireless-charging-pad.png",
    category: "Electronics",
    brand: "ChargeTech",
    description: "Universal wireless charging solution",
    discount: 29,
    inStock: true,
    tags: ["wireless", "charging", "universal", "convenient"],
  },
  {
    id: "6",
    name: "Premium Coffee Maker with Grinder",
    price: 299,
    rating: 4.8,
    reviewCount: 567,
    image: "/premium-coffee-maker.png",
    category: "Kitchen",
    brand: "BrewMaster",
    description: "Professional coffee brewing experience at home",
    isNew: true,
    inStock: true,
    tags: ["coffee", "brewing", "grinder", "premium"],
  },
  {
    id: "7",
    name: "Gaming Mechanical Keyboard RGB",
    price: 129,
    originalPrice: 179,
    rating: 4.6,
    reviewCount: 890,
    image: "/gaming-mechanical-keyboard.png",
    category: "Electronics",
    brand: "GameTech",
    description: "High-performance mechanical keyboard for gaming",
    discount: 28,
    inStock: true,
    tags: ["gaming", "keyboard", "mechanical", "rgb"],
  },
  {
    id: "8",
    name: "Portable Bluetooth Speaker Waterproof",
    price: 79,
    rating: 4.5,
    reviewCount: 345,
    image: "/portable-bluetooth-speaker.png",
    category: "Electronics",
    brand: "SoundWave",
    description: "Waterproof speaker for outdoor adventures",
    isBestseller: true,
    inStock: true,
    tags: ["bluetooth", "speaker", "waterproof", "portable"],
  },
]

const defaultFilters: SearchFilters = {
  category: "all",
  priceRange: [0, 1000],
  rating: 0,
  brand: "all",
  inStock: false,
  sortBy: "relevance",
}

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SearchState>({
    query: "",
    filters: defaultFilters,
    results: [],
    isLoading: false,
    suggestions: [],
  })

  const setQuery = (query: string) => {
    setState((prev) => ({ ...prev, query }))

    // Generate suggestions
    if (query.length > 0) {
      const suggestions = mockProducts
        .filter(
          (product) =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase())),
        )
        .slice(0, 5)
        .map((product) => product.name)

      setState((prev) => ({ ...prev, suggestions }))
    } else {
      setState((prev) => ({ ...prev, suggestions: [] }))
    }
  }

  const setFilters = (newFilters: Partial<SearchFilters>) => {
    setState((prev) => ({
      ...prev,
      filters: { ...prev.filters, ...newFilters },
    }))
  }

  const search = (query: string, filters?: Partial<SearchFilters>) => {
    setState((prev) => ({ ...prev, isLoading: true }))

    const currentFilters = filters ? { ...state.filters, ...filters } : state.filters

    // Simulate API delay
    setTimeout(() => {
      let results = mockProducts

      // Filter by query
      if (query) {
        results = results.filter(
          (product) =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase()) ||
            product.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase())) ||
            product.brand.toLowerCase().includes(query.toLowerCase()),
        )
      }

      // Apply filters
      if (currentFilters.category !== "all") {
        results = results.filter((product) => product.category === currentFilters.category)
      }

      if (currentFilters.brand !== "all") {
        results = results.filter((product) => product.brand === currentFilters.brand)
      }

      if (currentFilters.inStock) {
        results = results.filter((product) => product.inStock)
      }

      if (currentFilters.rating > 0) {
        results = results.filter((product) => product.rating >= currentFilters.rating)
      }

      // Filter by price range
      results = results.filter(
        (product) => product.price >= currentFilters.priceRange[0] && product.price <= currentFilters.priceRange[1],
      )

      // Sort results
      switch (currentFilters.sortBy) {
        case "price_low":
          results.sort((a, b) => a.price - b.price)
          break
        case "price_high":
          results.sort((a, b) => b.price - a.price)
          break
        case "rating":
          results.sort((a, b) => b.rating - a.rating)
          break
        case "newest":
          results.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
          break
        default:
          // Relevance - keep original order
          break
      }

      setState((prev) => ({
        ...prev,
        results,
        isLoading: false,
        query,
        filters: currentFilters,
      }))
    }, 500)
  }

  const clearSearch = () => {
    setState({
      query: "",
      filters: defaultFilters,
      results: [],
      isLoading: false,
      suggestions: [],
    })
  }

  return (
    <SearchContext.Provider value={{ state, setQuery, setFilters, search, clearSearch }}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider")
  }
  return context
}
