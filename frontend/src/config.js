// Website information
export const STORE = {
  name: "LaceUp",
  tagline: "Step Into Your Style",
  currency: "LKR",
  locale: "en-LK",
  country: "Sri Lanka"
}

// Navigation menu
export const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Men", path: "/products?department=men" },
  { name: "Women", path: "/products?department=women" },
  { name: "Kids", path: "/products?department=kids" },
  { name: "New Arrivals", path: "/products?collection=new" },
  { name: "Sale", path: "/products?collection=sale" }
]

// Product departments
export const DEPARTMENTS = [
  "Men",
  "Women",
  "Boys",
  "Girls",
  "Unisex"
]

// Initial product categories
export const CATEGORIES = {
  men: [
    "Sneakers",
    "Formal Shoes",
    "Sports Shoes",
    "Casual Shoes",
    "Slippers",
    "Boots",
    "Loafers",
    "Sandals"
  ],

  women: [
    "Sneakers",
    "Heels",
    "Flats",
    "Sandals",
    "Slippers",
    "Boots",
    "Wedges",
    "Loafers"
  ],

  boys: [
    "Sneakers",
    "School Shoes",
    "Sports Shoes",
    "Sandals",
    "Slippers",
    "Casual Shoes"
  ],

  girls: [
    "Sneakers",
    "School Shoes",
    "Sandals",
    "Ballet Flats",
    "Slippers",
    "Casual Shoes"
  ],

  unisex: [
    "Sneakers",
    "Sports Shoes",
    "Slippers",
    "Sandals"
  ]
}

// Product sorting options
export const SORT_OPTIONS = [
  { label: "Newest Arrivals", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Best Selling", value: "best_selling" },
  { label: "Highest Rated", value: "rating" },
  { label: "Biggest Discount", value: "discount" }
]

// Theme configuration
export const THEMES = {
  LIGHT: "light",
  DARK: "dark"
}

// Website display settings
export const UI_SETTINGS = {
  defaultTheme: "light",
  defaultSizeSystem: "UK",
  sizeSystems: ["UK", "US"],
  productsPerPage: 12,
  bannerInterval: 5000
}

// Customer account navigation
export const ACCOUNT_LINKS = [
  { name: "My Profile", path: "/profile" },
  { name: "My Orders", path: "/orders" },
  { name: "My Wishlist", path: "/wishlist" },
  { name: "My Cart", path: "/cart" },
  { name: "My Addresses", path: "/addresses" },
  { name: "Returns & Refunds", path: "/returns" }
]