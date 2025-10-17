import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { CategoriesState } from "@/types";
import { categoryAPI } from "@/lib/api/products";

export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async () => {
    const categories = await categoryAPI.getCategories(0, 50);
    return categories;
  }
);

export const searchCategories = createAsyncThunk(
  "categories/searchCategories",
  async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      return [];
    }
    const categories = await categoryAPI.searchCategories(searchQuery);
    return categories;
  }
);

const initialState: CategoriesState = {
  items: [],
  loading: false,
  error: null,
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch categories";
      })
      .addCase(searchCategories.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const { clearError } = categoriesSlice.actions;
export default categoriesSlice.reducer;
