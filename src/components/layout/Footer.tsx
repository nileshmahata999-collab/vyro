
import { Instagram, Facebook, ArrowUpRight } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-[#171717] px-6 py-16 text-white md:px-12 md:py-20">

      <div className="mx-auto max-w-[1400px]">

        <div className="grid gap-12 md:grid-cols-2">

          {/* Brand information */}
          <div>
            <h2 className="text-5xl font-black tracking-[-0.08em]">
              VYRO<span className="text-[#c58b70]">.</span>
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-7 text-white/50">
              Move Beyond Ordinary. Discover your style and make every step count.
            </p>

            <div className="mt-6 flex gap-5">
              <a href="#" aria-label="Instagram">
                <Instagram size={19} />
              </a>
              <a href="#" aria-label="Facebook">
                <Facebook size={19} />
              </a>
            </div>
          </div>

          {/* Footer navigation */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">

            <div>
              <h3 className="mb-5 text-[10px] font-bold uppercase tracking-widest text-white/40">
                Explore
              </h3>

              <div className="flex flex-col gap-3 text-xs text-white/80">
                <a href="#shop">New arrivals</a>
                <a href="#categories">Categories</a>
                <a href="#story">Our story</a>
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-[10px] font-bold uppercase tracking-widest text-white/40">
                Customer care
              </h3>

              <div className="flex flex-col gap-3 text-xs text-white/80">
                <a href="#footer">Contact us</a>
                <a href="#footer">Shipping policy</a>
                <a href="#footer">Return policy</a>
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-[10px] font-bold uppercase tracking-widest text-white/40">
                Discover
              </h3>

              <div className="flex flex-col gap-3 text-xs text-white/80">
                <a href="#shop">Footwear</a>
                <a href="#shop">Accessories</a>
                <a href="#shop">Collections</a>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-[10px] text-white/40 sm:flex-row">

          <p>© 2026 VYRO. All rights reserved.</p>

          <p className="tracking-widest">
            MOVE BEYOND ORDINARY.
          </p>

          <a href="#" className="flex items-center gap-1">
            Back to top <ArrowUpRight size={12} />
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer
