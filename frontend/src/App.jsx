import { useEffect, useState } from "react"

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useSearchParams
} from "react-router-dom"

import { ArrowRight } from "lucide-react"

import Navbar from "./components/Navbar"

import { STORE, THEMES } from "./config"

import {
  getSavedTheme,
  applyTheme
} from "./helpers"


// Temporary homepage
function Home() {
  return (
    <main className="page-container py-10">

      <section
        className="rounded-3xl min-h-[480px] flex items-center px-8 md:px-20"
        style={{
          backgroundColor: "var(--surface)"
        }}
      >

        <div className="max-w-2xl">

          <p className="text-brand font-bold tracking-widest text-sm mb-5">
            NEW COLLECTION 2027
          </p>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
            Step Into
            <br />
            Your <span className="text-brand">Style.</span>
          </h1>

          <p className="text-secondary mt-6 text-lg max-w-md">
            Discover footwear for every occasion.
            Find your perfect pair with {STORE.name}.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <Link
              to="/products"
              className="btn-primary"
            >
              Shop Now
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/products?collection=new"
              className="btn-secondary"
            >
              New Arrivals
            </Link>

          </div>

        </div>

      </section>

    </main>
  )
}


// Temporary products page
function Products() {

  const [searchParams] = useSearchParams()

  const search = searchParams.get("search")
  const department = searchParams.get("department")
  const collection = searchParams.get("collection")

  return (
    <main className="page-container py-16">

      <h1 className="section-title capitalize">

        {search
          ? `Search results for "${search}"`
          : department ||
            (collection === "new"
              ? "New Arrivals"
              : collection) ||
            "All Products"
        }

      </h1>

      <p className="text-secondary mt-4">
        Product collection coming soon.
      </p>

      <Link
        to="/"
        className="btn-secondary mt-6"
      >
        Back to Home
      </Link>

    </main>
  )
}


// Temporary login page
function Login() {
  return (
    <main className="page-container py-20 text-center">

      <h1 className="section-title">
        Welcome to LaceUp
      </h1>

      <p className="text-secondary mt-4">
        Please sign in to access your account,
        wishlist and shopping cart.
      </p>

      <Link
        to="/"
        className="btn-primary mt-6"
      >
        Continue Shopping
      </Link>

    </main>
  )
}


// Main application
function App() {

  const [theme, setTheme] = useState(getSavedTheme)

  // Apply saved theme
  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  // Change dark and light mode
  function toggleTheme() {
    setTheme((current) =>
      current === THEMES.LIGHT
        ? THEMES.DARK
        : THEMES.LIGHT
    )
  }

  return (
    <BrowserRouter>

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/wishlist"
          element={<Login />}
        />

        <Route
          path="/cart"
          element={<Login />}
        />

        <Route
          path="*"
          element={<Home />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App