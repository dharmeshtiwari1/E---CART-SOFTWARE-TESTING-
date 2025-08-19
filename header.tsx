"use client"
import { Menu, Heart, User, LogOut, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { CartSidebar } from "./cart-sidebar"
import { AuthModal } from "./auth-modal"
import { SearchBar } from "./search-bar"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { useWishlist } from "@/lib/wishlist-context"
import Link from "next/link"

export function Header() {
  const { state: cartState } = useCart()
  const { state: authState, logout } = useAuth()
  const { state: wishlistState } = useWishlist()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-2xl font-serif font-black text-primary">
              ShopHub
            </Link>
          </div>

          {/* Search bar */}
          <SearchBar />

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {authState.user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hidden md:flex">
                    <User className="h-4 w-4 mr-2" />
                    {authState.user.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                      <User className="h-4 w-4 mr-2" />
                      My Profile
                    </Link>
                  </DropdownMenuItem>
                  {authState.user.role === "admin" && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/admin">
                          <Settings className="h-4 w-4 mr-2" />
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <AuthModal>
                <Button variant="ghost" size="sm" className="hidden md:flex">
                  <User className="h-4 w-4 mr-2" />
                  Login
                </Button>
              </AuthModal>
            )}

            <Button variant="ghost" size="sm" className="relative" asChild>
              <Link href="/wishlist">
                <Heart className="h-4 w-4" />
                {wishlistState.itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center">
                    {wishlistState.itemCount}
                  </span>
                )}
                <span className="sr-only">Wishlist</span>
              </Link>
            </Button>

            <CartSidebar>
              <Button variant="ghost" size="sm" className="relative">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9"
                  />
                </svg>
                {cartState.itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center">
                    {cartState.itemCount}
                  </span>
                )}
                <span className="sr-only">Shopping cart</span>
              </Button>
            </CartSidebar>

            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex h-12 items-center space-x-8 text-sm">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center space-x-1 hover:text-accent">
              <span>Electronics</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/search?category=Electronics">All Electronics</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Smartphones</DropdownMenuItem>
              <DropdownMenuItem>Laptops</DropdownMenuItem>
              <DropdownMenuItem>Headphones</DropdownMenuItem>
              <DropdownMenuItem>Cameras</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center space-x-1 hover:text-accent">
              <span>Fashion</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/search?category=Fashion">All Fashion</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Men's Clothing</DropdownMenuItem>
              <DropdownMenuItem>Women's Clothing</DropdownMenuItem>
              <DropdownMenuItem>Shoes</DropdownMenuItem>
              <DropdownMenuItem>Accessories</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/search?category=Furniture" className="hover:text-accent">
            Furniture
          </Link>
          <Link href="/search?category=Kitchen" className="hover:text-accent">
            Kitchen
          </Link>
          <a href="#" className="hover:text-accent">
            Sports
          </a>
          <a href="#" className="hover:text-accent">
            Books
          </a>
          <a href="#" className="hover:text-accent">
            Beauty
          </a>
        </nav>
      </div>
    </header>
  )
}
