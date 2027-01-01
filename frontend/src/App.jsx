import { ShoppingBag } from "lucide-react"

function App() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-white">

      <ShoppingBag
        size={80}
        className="text-orange-500 mb-6"
      />

      <h1 className="text-7xl font-bold tracking-tight">
        Lace<span className="text-orange-500">Up</span>
      </h1>

      <p className="text-gray-400 text-xl mt-4">
        Step Into Your Style.
      </p>

      <button className="mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition duration-300">
        Explore Collection
      </button>

    </div>
  )
}

export default App