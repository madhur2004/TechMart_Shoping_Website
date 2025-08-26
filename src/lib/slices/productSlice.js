import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async Thunks
export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  return response.json();
});

export const fetchCategories = createAsyncThunk("products/fetchCategories", async () => {
  const response = await fetch("https://fakestoreapi.com/products/categories");
  return response.json();
});

// export const fetchProductsByCategory = createAsyncThunk(
//   "products/fetchProductsByCategory",
//   async (category) => {
//     const response = await fetch(`https://fakestoreapi.com/products/category/${category}`);
//     return response.json();
//   }
// );

// Initial State
const initialState = {
  allItems: [], // All products (unchanged)
  items: [],     // Filtered products (shown on screen)
  categories: [],
  loading: false,
  error: null,
  searchQuery: "",
  selectedCategory: "",
  sortOrder: "",
  hotDealActive: false, // ✅ NEW toggle
};

// Slice
const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      productsSlice.caseReducers.applyFilters(state); // reapply filters
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      productsSlice.caseReducers.applyFilters(state);
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
      productsSlice.caseReducers.applyFilters(state);
    },
    toggleHotDeal: (state) => {
      state.hotDealActive = !state.hotDealActive;
      productsSlice.caseReducers.applyFilters(state);
    },
    applyFilters: (state) => {
      let filtered = [...state.allItems];

      // Filter by category
      if (state.selectedCategory) {
        filtered = filtered.filter(item => item.category === state.selectedCategory);
      }

      // Filter by search
      if (state.searchQuery.trim() !== "") {
        filtered = filtered.filter(item =>
          item.title.toLowerCase().includes(state.searchQuery.toLowerCase())
        );
      }

      // Filter hot deals
      if (state.hotDealActive) {
        filtered = filtered.filter(item => item.rating.rate >= 4.5);
      }

      // Sort products
      if (state.sortOrder === "lowToHigh") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (state.sortOrder === "highToLow") {
        filtered.sort((a, b) => b.price - a.price);
      } else if (state.sortOrder === "rating") {
        filtered.sort((a, b) => b.rating.rate - a.rating.rate);
      }

      state.items = filtered;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.allItems = action.payload;
        state.items = action.payload; // default load
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch products";
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      // .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
      //   state.loading = false;
      //   state.allItems = action.payload;
      //   productsSlice.caseReducers.applyFilters(state); // apply filter on category load
    // });
    
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortOrder,
  toggleHotDeal,
  applyFilters,
} = productsSlice.actions;

export default productsSlice.reducer;
