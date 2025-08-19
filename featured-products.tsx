import { ProductCard } from "./product-card"

const featuredProducts = [
  {
    id: "1",
    name: "Premium Wireless Headphones with Noise Cancellation",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviewCount: 1250,
    image: "/premium-wireless-headphones.png",
    discount: 25,
    isBestseller: true,
  },
  {
    id: "2",
    name: "Smart Fitness Watch with Heart Rate Monitor",
    price: 199,
    rating: 4.6,
    reviewCount: 890,
    image: "/smart-fitness-watch.png",
    isNew: true,
  },
  {
    id: "3",
    name: "Professional Camera Lens 50mm f/1.8",
    price: 449,
    originalPrice: 549,
    rating: 4.9,
    reviewCount: 456,
    image: "/professional-camera-lens.png",
    discount: 18,
  },
  {
    id: "4",
    name: "Ergonomic Office Chair with Lumbar Support",
    price: 349,
    rating: 4.7,
    reviewCount: 678,
    image: "/ergonomic-office-chair.png",
    isBestseller: true,
  },
  {
    id: "5",
    name: "Wireless Charging Pad for All Devices",
    price: 49,
    originalPrice: 69,
    rating: 4.4,
    reviewCount: 234,
    image: "/wireless-charging-pad.png",
    discount: 29,
  },
  {
    id: "6",
    name: "Premium Coffee Maker with Grinder",
    price: 299,
    rating: 4.8,
    reviewCount: 567,
    image: "/premium-coffee-maker.png",
    isNew: true,
  },
  {
    id: "7",
    name: "Gaming Mechanical Keyboard RGB",
    price: 129,
    originalPrice: 179,
    rating: 4.6,
    reviewCount: 890,
    image: "/gaming-mechanical-keyboard.png",
    discount: 28,
  },
  {
    id: "8",
    name: "Portable Bluetooth Speaker Waterproof",
    price: 79,
    rating: 4.5,
    reviewCount: 345,
    image: "/portable-bluetooth-speaker.png",
    isBestseller: true,
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-primary mb-4">Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of the best products with amazing deals
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  )
}
