
import { useState } from 'react'
import {
  Search,
  ShoppingBag,
  UserRound,
  Menu,
  X,
} from 'lucide-react'

interface NavbarProps {
  cartCount: number
  onCartClick: () => void
}

function Navbar({ cartCount, onCartClick }: NavbarProps) {
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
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
          <a href="#shop">New Arrivals</a>
          <a href="#categories">Categories</a>
          <a href="#shop">Footwear</a>
          <a href="#story">Our Story</a>
        </div>

        <div className="flex items-center gap-4">
          <button aria-label="Search" className="hidden sm:block">
            <Search size={20} />
          </button>

          <button aria-label="Account" className="hidden sm:block">
            <UserRound size={20} />
          </button>

          <button
            aria-label="Shopping bag"
            className="relative"
            onClick={onCartClick}
          >
            <ShoppingBag size={21} />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#a65d42] text-[9px] text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </nav>

      {mobileMenu && (
        <div className="border-t border-black/10 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5 text-xs font-semibold uppercase tracking-widest">
            <a href="#shop" onClick={() => setMobileMenu(false)}>New Arrivals</a>
            <a href="#categories" onClick={() => setMobileMenu(false)}>Categories</a>
            <a href="#story" onClick={() => setMobileMenu(false)}>Our Story</a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
