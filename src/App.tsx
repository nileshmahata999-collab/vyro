
import { useState } from 'react'
import {
  Search,
  ShoppingBag,
  UserRound,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Heart,
  Truck,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react'

const categories = [
  {
    name: 'Sneakers',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
  },
  {
    name: 'Casual Shoes',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700',
  },
  {
    name: 'Watches',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700',
  },
  {
    name: 'Bags',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700',
  },
]

const products = [
  {
    id: 1,
    name: 'Urban Runner',
    category: 'Sneakers',
    price: 2499,
    tag: 'BESTSELLER',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700',
  },
  {
    id: 2,
    name: 'Classic Street',
    category: 'Casual Shoes',
    price: 1899,
    tag: 'NEW ARRIVAL',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700',
  },
  {
    id: 3,
    name: 'Essential Time',
    category: 'Watches',
    price: 3299,
    tag: '',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700',
  },
  {
    id: 4,
    name: 'Everyday Carry',
    category: 'Bags',
    price: 1599,
    tag: '',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700',
  },
]

function App() {
  const [cartCount, setCartCount] = useState(0)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [wishlist, setWishlist] = useState<number[]>([])

  const toggleWishlist = (id: number) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#171717]">
      {/* Announcement bar */}
      <div className="bg-[#171717] px-4 py-2 text-center text-[10px] tracking-[0.2em] text-white sm:text-xs">
        COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹1,999
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#faf9f6]/95 backdrop-blur">
        <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 md:px-10">
          <button
            className="md:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X size={23} /> : <Menu size={23} />}
          </button>

          <a href="#" className="text-3xl font-black tracking-[-0.08em]">
            VYRO<span className="text-[#a65d42]">.</span>
          </a>

          <div className="hidden items-center gap-9 text-[11px] font-semibold uppercase tracking-[0.16em] md:flex">
            <a href="#shop" className="transition hover:text-[#a65d42]">New Arrivals</a>
            <a href="#categories" className="transition hover:text-[#a65d42]">Categories</a>
            <a href="#shop" className="transition hover:text-[#a65d42]">Footwear</a>
            <a href="#story" className="transition hover:text-[#a65d42]">Our Story</a>
          </div>

          <div className="flex items-center gap-4">
            <button aria-label="Search" className="hidden sm:block">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button aria-label="Account" className="hidden sm:block">
              <UserRound size={20} strokeWidth={1.5} />
            </button>
            <button
              aria-label="Shopping bag"
              className="relative"
              onClick={() => alert(`You have ${cartCount} item(s) in your bag.`)}
            >
              <ShoppingBag size={21} strokeWidth={1.5} />
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#a65d42] text-[9px] text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </nav>

        {mobileMenu && (
          <div className="border-t border-black/10 bg-[#faf9f6] px-6 py-5 md:hidden">
            <div className="flex flex-col gap-5 text-xs font-semibold uppercase tracking-widest">
              <a href="#shop" onClick={() => setMobileMenu(false)}>New Arrivals</a>
              <a href="#categories" onClick={() => setMobileMenu(false)}>Categories</a>
              <a href="#shop" onClick={() => setMobileMenu(false)}>Footwear</a>
              <a href="#story" onClick={() => setMobileMenu(false)}>Our Story</a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative mx-4 mt-4 min-h-[540px] overflow-hidden bg-[#e8e2d9] sm:mx-8 md:min-h-[650px]">
          <img
            src="https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=1800"
            alt="Contemporary footwear editorial"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />

          <div className="relative flex min-h-[540px] max-w-7xl flex-col items-start justify-center px-8 py-16 text-white sm:px-16 md:min-h-[650px] md:px-24">
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.35em] sm:text-xs">
              THE NEW WAY FORWARD
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl md:text-8xl">
              Move beyond
              <br />
              ordinary<span className="text-[#d5a58e]">.</span>
            </h1>
            <p className="mt-7 max-w-sm text-sm leading-7 text-white/80 sm:text-base">
              Designed for movement. Made for expression.
              Discover pieces that move with your world.
            </p>
            <a
              href="#shop"
              className="mt-9 inline-flex items-center gap-5 bg-white px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-black transition hover:bg-[#d5a58e]"
            >
              Explore collection <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="absolute bottom-7 right-8 hidden text-[10px] tracking-[0.25em] text-white/80 md:block">
            VYRO — COLLECTION 001
          </div>
        </section>

        {/* Intro */}
        <section className="mx-auto max-w-7xl px-6 py-20 text-center md:py-28">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">
            NOT JUST WHAT YOU WEAR
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.045em] sm:text-5xl">
            Your style. Your pace.
            <br />
            <span className="text-[#a65d42]">Your own direction.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-500">
            Thoughtfully selected footwear and everyday essentials
            for people who refuse to stand still.
          </p>
        </section>

        {/* Categories */}
        <section id="categories" className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a65d42]">
                FIND YOUR STYLE
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Shop by category
              </h2>
            </div>
            <a href="#shop" className="hidden items-center gap-2 text-xs font-semibold sm:flex">
              View all <ArrowRight size={15} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {categories.map((category) => (
              <a href="#shop" key={category.name} className="group relative overflow-hidden bg-[#eeeae4]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                  <span className="text-sm font-semibold sm:text-lg">{category.name}</span>
                  <ArrowUpRight size={18} />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Products */}
        <section id="shop" className="bg-[#f0eee9] px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a65d42]">
                  THE VYRO EDIT
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Selected for you
                </h2>
              </div>
              <a href="#categories" className="flex items-center gap-2 text-xs font-semibold">
                Explore all <ArrowRight size={15} />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {products.map((product) => (
                <article key={product.id} className="group">
                  <div className="relative overflow-hidden bg-white">
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>

                    {product.tag && (
                      <span className="absolute left-3 top-3 bg-white px-2 py-1 text-[8px] font-bold tracking-widest sm:left-4 sm:top-4">
                        {product.tag}
                      </span>
                    )}

                    <button
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Toggle wishlist"
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white"
                    >
                      <Heart
                        size={17}
                        fill={wishlist.includes(product.id) ? '#a65d42' : 'none'}
                        color={wishlist.includes(product.id) ? '#a65d42' : 'currentColor'}
                      />
                    </button>

                    <button
                      onClick={() => setCartCount((count) => count + 1)}
                      className="absolute bottom-0 left-0 w-full translate-y-full bg-[#171717] py-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white transition-transform group-hover:translate-y-0 max-md:static max-md:translate-y-0"
                    >
                      Add to bag +
                    </button>
                  </div>

                  <div className="flex items-start justify-between gap-2 pt-4">
                    <div>
                      <h3 className="text-xs font-semibold sm:text-sm">{product.name}</h3>
                      <p className="mt-1 text-[10px] text-neutral-500">{product.category}</p>
                    </div>
                    <p className="text-xs font-semibold sm:text-sm">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Brand story */}
        <section id="story" className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-20 md:px-16 md:py-32">
          <div className="overflow-hidden bg-[#e8e2d9]">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000"
              alt="Minimal contemporary fashion"
              className="aspect-[4/5] h-full w-full object-cover"
            />
          </div>
          <div className="max-w-lg">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a65d42]">
              THE VYRO PHILOSOPHY
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-6xl">
              Style is a way of moving through the world.
            </h2>
            <p className="mt-7 text-sm leading-8 text-neutral-500">
              We believe everyday essentials should feel anything but ordinary.
              VYRO brings together thoughtful design, everyday comfort and
              personal expression in one place.
            </p>
            <a href="#categories" className="mt-8 inline-flex items-center gap-3 border-b border-black pb-2 text-[10px] font-bold uppercase tracking-[0.2em]">
              Discover VYRO <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        {/* Benefits */}
        <section className="border-y border-black/10 bg-white px-5 py-12 md:px-10">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-9 sm:grid-cols-3">
            <div className="flex items-center justify-center gap-4">
              <Truck size={25} strokeWidth={1.3} />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider">Free shipping</h3>
                <p className="mt-1 text-[10px] text-neutral-500">On eligible orders</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <RefreshCw size={24} strokeWidth={1.3} />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider">Easy returns</h3>
                <p className="mt-1 text-[10px] text-neutral-500">Simple return process</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <ShieldCheck size={25} strokeWidth={1.3} />
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider">Secure shopping</h3>
                <p className="mt-1 text-[10px] text-neutral-500">Your trust matters</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#171717] px-6 py-16 text-white md:px-12 md:py-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-5xl font-black tracking-[-0.08em]">
                VYRO<span className="text-[#c58b70]">.</span>
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-7 text-white/50">
                Move Beyond Ordinary. Discover your style and make every step count.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <h3 className="mb-5 text-[10px] font-bold uppercase tracking-widest text-white/40">Explore</h3>
                <div className="flex flex-col gap-3 text-xs text-white/80">
                  <a href="#shop">New arrivals</a>
                  <a href="#categories">Categories</a>
                  <a href="#story">Our story</a>
                </div>
              </div>
              <div>
                <h3 className="mb-5 text-[10px] font-bold uppercase tracking-widest text-white/40">Help</h3>
                <div className="flex flex-col gap-3 text-xs text-white/80">
                  <a href="#footer">Contact us</a>
                  <a href="#footer">Shipping</a>
                  <a href="#footer">Returns</a>
                </div>
              </div>
              <div>
                <h3 className="mb-5 text-[10px] font-bold uppercase tracking-widest text-white/40">Follow us</h3>
                <a href="#footer" aria-label="Instagram" className="inline-flex items-center gap-2 text-xs text-white/80">
                 <span className="text-lg font-bold">@</span> Instagram
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-[10px] text-white/40 sm:flex-row">
            <p>© 2026 VYRO. All rights reserved.</p>
            <p>MOVE BEYOND ORDINARY.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
