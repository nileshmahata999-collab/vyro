
import { Heart } from 'lucide-react'

interface Product {
  id: number
  name: string
  category: string
  price: number
  tag: string
  image: string
}

interface ProductCardProps {
  product: Product
  isWishlisted: boolean
  onToggleWishlist: (id: number) => void
  onAddToCart: (id: number) => void
}

function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="group">

      <div className="relative overflow-hidden bg-white">

        {/* Product image */}
        <div className="aspect-[4/5] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </div>

        {/* Product tag */}
        {product.tag && (
          <span className="absolute left-3 top-3 bg-white px-2 py-1 text-[8px] font-bold tracking-widest sm:left-4 sm:top-4">
            {product.tag}
          </span>
        )}

        {/* Wishlist button */}
        <button
          onClick={() => onToggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white"
        >
          <Heart
            size={17}
            fill={isWishlisted ? '#a65d42' : 'none'}
            color={isWishlisted ? '#a65d42' : 'currentColor'}
          />
        </button>

        {/* Add to cart */}
        <button
          onClick={() => onAddToCart(product.id)}
          className="absolute bottom-0 left-0 w-full translate-y-full bg-[#171717] py-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white transition-transform group-hover:translate-y-0 max-md:static max-md:translate-y-0"
        >
          Add to bag +
        </button>

      </div>

      {/* Product information */}
      <div className="flex items-start justify-between gap-2 pt-4">
        <div>
          <h3 className="text-xs font-semibold sm:text-sm">
            {product.name}
          </h3>

          <p className="mt-1 text-[10px] text-neutral-500">
            {product.category}
          </p>
        </div>

        <p className="text-xs font-semibold sm:text-sm">
          ₹{product.price.toLocaleString('en-IN')}
        </p>
      </div>

    </article>
  )
}

export default ProductCard
