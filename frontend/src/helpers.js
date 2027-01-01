import { STORE, THEMES } from "./config"

// Format prices in Sri Lankan Rupees
export function formatPrice(amount) {
  return new Intl.NumberFormat(STORE.locale, {
    style: "currency",
    currency: STORE.currency
  }).format(amount) }

// Calculate product discount percentage
export function calculateDiscount(originalPrice, salePrice) {
  if (
    originalPrice <= 0 ||
    salePrice < 0 ||
    salePrice >= originalPrice
  ) {
    return 0
  }
  return Math.round(
    ((originalPrice - salePrice) / originalPrice) * 100
  ) }

// Check product stock availability
export function getStockStatus(quantity) {
  if (quantity <= 0) {
    return "Out of Stock" }

  if (quantity <= 5) {
    return `Only ${quantity} left` }

  return "In Stock"
}

// Format customer ratings
export function formatRating(rating) {
  return Number(rating || 0).toFixed(1)
}

// Get saved website theme
export function getSavedTheme() {
  return localStorage.getItem("laceup-theme") === THEMES.DARK
    ? THEMES.DARK
    : THEMES.LIGHT
}

// Apply dark or light theme
export function applyTheme(theme) {
  const selectedTheme =
    theme === THEMES.DARK
      ? THEMES.DARK
      : THEMES.LIGHT

  document.documentElement.dataset.theme = selectedTheme
  localStorage.setItem("laceup-theme", selectedTheme)
}

// Find selected product colour
export function getSelectedColor(colors, colorId) {
  return colors.find(
    (color) => color.id === colorId
  )
}

// Find the selected colour and size combination
export function getSelectedVariant(
  variants,
  colorId,
  sizeId
) {
  return variants.find(
    (variant) =>
      variant.colorId === colorId &&
      variant.sizeId === sizeId
  )
}

// Get available sizes for a selected colour
export function getAvailableSizes(variants, colorId) {
  return variants.filter(
    (variant) =>
      variant.colorId === colorId &&
      variant.stock > 0
  )
}

// Calculate shopping cart subtotal
export function calculateCartTotal(cartItems) {
  return cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  )
}

// Calculate total number of items in the cart
export function getCartItemCount(cartItems) {
  return cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )
}


// Format dates
export function formatDate(date) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  })
}