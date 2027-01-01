import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

import {
  Search,
  Heart,
  ShoppingBag,
  UserRound,
  Moon,
  Sun,
  Menu,
  X
} from "lucide-react"

import { NAV_LINKS, THEMES, STORE } from "../config"

function Navbar({ theme, toggleTheme }) {

  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState("")

  const navigate = useNavigate()

  // Handle product search
  function handleSearch(event) {
    event.preventDefault()

    const keyword = search.trim()

    if (!keyword) return

    navigate(
      `/products?search=${encodeURIComponent(keyword)}`
    )

    setSearchOpen(false)
    setMenuOpen(false)
    setSearch("")
  }

  // Close mobile navigation
  function closeMenu() {
    setMenuOpen(false)
    setSearchOpen(false)
  }

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-black text-white text-center py-2.5 px-4 text-xs tracking-wider">
        FREE ISLANDWIDE DELIVERY ON ORDERS OVER RS. 15,000
      </div>

      {/* Main navigation */}
      <header
        className="sticky top-0 z-50"
        style={{
          backgroundColor: "var(--background)",
          borderBottom: "1px solid var(--border)"
        }}
      >

        <div className="page-container flex items-center justify-between h-20">

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

          {/* Website logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="text-3xl font-black tracking-tighter"
            aria-label={`${STORE.name} home`}
          >
            Lace<span className="text-brand">Up</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-8">

            {NAV_LINKS.map((link) => (

              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className="font-semibold text-sm hover:text-orange-500 transition-colors"
              >
                <span
                  className={
                    link.name === "Sale"
                      ? "text-red-500"
                      : ""
                  }
                >
                  {link.name}
                </span>
              </Link>

            ))}

          </nav>

          {/* Navigation icons */}
          <div className="flex items-center gap-1">

            {/* Search */}
            <button
              className="icon-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search products"
              aria-expanded={searchOpen}
            >
              <Search size={22} />
            </button>

            {/* Theme switch */}
            <button
              className="icon-btn"
              onClick={toggleTheme}
              aria-label="Change website theme"
            >
              {theme === THEMES.LIGHT
                ? <Moon size={21} />
                : <Sun size={21} />
              }
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="hidden sm:block"
              aria-label="Wishlist"
            >
              <span className="icon-btn">
                <Heart size={22} />
              </span>
            </Link>

            {/* Shopping cart */}
            <Link
              to="/cart"
              className="icon-btn"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={22} />
            </Link>

            {/* Customer account */}
            <Link
              to="/login"
              className="hidden sm:block"
              aria-label="Customer account"
            >
              <span className="icon-btn">
                <UserRound size={22} />
              </span>
            </Link>

          </div>

        </div>

        {/* Search panel */}
        {searchOpen && (

          <div className="page-container pb-5">

            <form
              onSubmit={handleSearch}
              className="flex items-center gap-3"
            >

              <input
                type="search"
                placeholder="Search for sneakers, heels, slippers..."
                className="form-input"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                maxLength={100}
                aria-label="Search footwear"
              />

              <button
                type="submit"
                className="btn-primary"
                aria-label="Submit search"
              >
                <Search size={20} />
              </button>

            </form>

          </div>

        )}

        {/* Mobile navigation */}
        {menuOpen && (

          <nav
            className="lg:hidden px-6 py-5"
            style={{
              backgroundColor: "var(--background)",
              borderTop: "1px solid var(--border)"
            }}
          >

            {NAV_LINKS.map((link) => (

              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className="block py-3 font-semibold"
              >
                {link.name}
              </Link>

            ))}

            <Link
              to="/wishlist"
              onClick={closeMenu}
              className="block py-3 font-semibold"
            >
              My Wishlist
            </Link>

            <Link
              to="/login"
              onClick={closeMenu}
              className="block py-3 font-semibold"
            >
              My Account
            </Link>

          </nav>

        )}

      </header>
    </>
  )
}

export default Navbar