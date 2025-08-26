import { createSlice } from "@reduxjs/toolkit"

// Initial State
const initialState = {
  items: [],
}

// Load wishlist from localStorage
const loadWishlistFromStorage = () => {
  if (typeof window !== "undefined") {
    const savedWishlist = localStorage.getItem("techmart-wishlist")
    if (savedWishlist) {
      return JSON.parse(savedWishlist)
    }
  }
  return initialState
}

// Save wishlist to localStorage
const saveWishlistToStorage = (state) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("techmart-wishlist", JSON.stringify(state))
  }
}

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: loadWishlistFromStorage(),
  reducers: {
    addToWishlist: (state, action) => {
      const exists = state.items.find((item) => item.id === action.payload.id)
      if (!exists) {
        state.items.push(action.payload)
        saveWishlistToStorage(state)
      }
    },
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
      saveWishlistToStorage(state)
    },
  },
})

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
