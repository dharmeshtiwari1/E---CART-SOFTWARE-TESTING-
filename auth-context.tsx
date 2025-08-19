"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: string
  role: "user" | "admin"
}

export interface Order {
  id: string
  date: string
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  total: number
  items: Array<{
    id: string
    name: string
    price: number
    quantity: number
    image: string
  }>
  shippingAddress?: {
    firstName: string
    lastName: string
    address: string
    city: string
    state: string
    zipCode: string
  }
}

interface AuthState {
  user: User | null
  isLoading: boolean
  orders: Order[]
}

type AuthAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "LOGIN_SUCCESS"; payload: User }
  | { type: "LOGOUT" }
  | { type: "UPDATE_PROFILE"; payload: Partial<User> }
  | { type: "SET_ORDERS"; payload: Order[] }
  | { type: "ADD_ORDER"; payload: Order }

const AuthContext = createContext<{
  state: AuthState
  dispatch: React.Dispatch<AuthAction>
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  addOrder: (order: Omit<Order, "id" | "date">) => void
} | null>(null)

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }

    case "LOGIN_SUCCESS":
      return { ...state, user: action.payload, isLoading: false }

    case "LOGOUT":
      return { ...state, user: null, orders: [] }

    case "UPDATE_PROFILE":
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      }

    case "SET_ORDERS":
      return { ...state, orders: action.payload }

    case "ADD_ORDER":
      return { ...state, orders: [action.payload, ...state.orders] }

    default:
      return state
  }
}

// Mock user data for demo
const mockUsers = [
  {
    id: "1",
    email: "demo@shophub.com",
    name: "Demo User",
    avatar: "/user-avatar-demo.png",
    createdAt: "2024-01-15",
    role: "user" as const,
  },
  {
    id: "admin",
    email: "admin@shophub.com",
    name: "Admin User",
    avatar: "/admin-avatar.png",
    createdAt: "2024-01-01",
    role: "admin" as const,
  },
]

const mockOrders: Order[] = [
  {
    id: "ORD-001",
    date: "2024-01-20",
    status: "delivered",
    total: 299,
    items: [
      {
        id: "1",
        name: "Premium Wireless Headphones",
        price: 299,
        quantity: 1,
        image: "/premium-wireless-headphones.png",
      },
    ],
    shippingAddress: {
      firstName: "Demo",
      lastName: "User",
      address: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
    },
  },
  {
    id: "ORD-002",
    date: "2024-01-18",
    status: "shipped",
    total: 248,
    items: [
      {
        id: "2",
        name: "Smart Fitness Watch",
        price: 199,
        quantity: 1,
        image: "/smart-fitness-watch.png",
      },
      {
        id: "5",
        name: "Wireless Charging Pad",
        price: 49,
        quantity: 1,
        image: "/wireless-charging-pad.png",
      },
    ],
    shippingAddress: {
      firstName: "Demo",
      lastName: "User",
      address: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
    },
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isLoading: false,
    orders: [],
  })

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user")
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser)
        dispatch({ type: "LOGIN_SUCCESS", payload: user })

        // Load orders from localStorage or use mock data
        const savedOrders = localStorage.getItem("orders")
        if (savedOrders) {
          dispatch({ type: "SET_ORDERS", payload: JSON.parse(savedOrders) })
        } else {
          dispatch({ type: "SET_ORDERS", payload: mockOrders })
        }
      } catch (error) {
        console.error("Failed to load user from localStorage:", error)
      }
    }
  }, [])

  // Save orders to localStorage whenever they change
  useEffect(() => {
    if (state.orders.length > 0) {
      localStorage.setItem("orders", JSON.stringify(state.orders))
    }
  }, [state.orders])

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true })

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user = mockUsers.find((u) => u.email === email)
    if (user && (password === "password" || (user.role === "admin" && password === "admin123"))) {
      dispatch({ type: "LOGIN_SUCCESS", payload: user })

      // Load orders from localStorage or use mock data
      const savedOrders = localStorage.getItem("orders")
      if (savedOrders) {
        dispatch({ type: "SET_ORDERS", payload: JSON.parse(savedOrders) })
      } else {
        dispatch({ type: "SET_ORDERS", payload: mockOrders })
      }

      localStorage.setItem("user", JSON.stringify(user))
      return true
    }

    dispatch({ type: "SET_LOADING", payload: false })
    return false
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true })

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock registration - in real app, this would be an API call
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      createdAt: new Date().toISOString().split("T")[0],
      role: "user",
    }

    dispatch({ type: "LOGIN_SUCCESS", payload: newUser })
    localStorage.setItem("user", JSON.stringify(newUser))
    return true
  }

  const logout = () => {
    dispatch({ type: "LOGOUT" })
    localStorage.removeItem("user")
    localStorage.removeItem("orders")
  }

  const addOrder = (orderData: Omit<Order, "id" | "date">) => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString().split("T")[0],
    }
    dispatch({ type: "ADD_ORDER", payload: newOrder })
  }

  return (
    <AuthContext.Provider value={{ state, dispatch, login, register, logout, addOrder }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
