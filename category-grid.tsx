import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

const categories = [
  {
    name: "Electronics",
    image: "/electronics-gadgets.png",
    itemCount: "10,000+ items",
  },
  {
    name: "Fashion",
    image: "/fashion-clothing-display.png",
    itemCount: "25,000+ items",
  },
  {
    name: "Furniture",
    image: "/home-and-garden.png",
    itemCount: "15,000+ items",
  },
  {
    name: "Sports",
    image: "/sports-equipment-category.png",
    itemCount: "8,000+ items",
  },
  {
    name: "Beauty",
    image: "/beauty-cosmetics-category.png",
    itemCount: "12,000+ items",
  },
  {
    name: "Books",
    image: "/books-literature-category.png",
    itemCount: "50,000+ items",
  },
]

export function CategoryGrid() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-primary mb-4">Shop by Category</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our wide range of categories and find exactly what you're looking for
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={`/search?category=${category.name}`}>
              <Card className="group cursor-pointer hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-4 text-center">
                  <div className="aspect-square mb-4 overflow-hidden rounded-lg">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.itemCount}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
