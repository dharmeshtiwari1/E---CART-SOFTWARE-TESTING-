import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-primary/5 to-accent/5 py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-6xl font-serif font-black text-primary leading-tight">
              Discover Amazing Products
            </h1>
            <p className="text-lg text-muted-foreground max-w-md">
              Shop from millions of products with fast delivery, secure payments, and unbeatable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                Explore Categories
              </Button>
            </div>
          </div>

          <div className="relative">
            <img src="/modern-ecommerce-hero.png" alt="Shopping hero" className="w-full h-auto rounded-lg shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
