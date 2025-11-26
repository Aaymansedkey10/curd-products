import { Fetch } from "@/hooks/Fetch";
import type { IProduct } from "@/types/Products";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
interface ICategoriesSlice {
  isLoading: boolean;
  categories: string[];
  categoriesLocal: string[];
  products: IProduct[];
  error: string | null;
}

const initialState: ICategoriesSlice = {
  isLoading: false,
  categories: [],
  categoriesLocal: [],
  products: [],
  error: null,
};

export const getAllCategories = createAsyncThunk(
  "categoriesSlice/getAllCategories",
  async (_, { rejectWithValue }) => {
    try {
      const res = await Fetch.get("/products/category-list");
      return res.data;
    } catch (err: any) {
      return rejectWithValue(
        err.message || "failed for fetching get all categories"
      );
    }
  }
);

export const getCategoryProducts = createAsyncThunk(
  "categoriesSlice/getCategoryProducts",
  async (category: string, { rejectWithValue }) => {
    try {
      const res = await Fetch.get(`/products/category/${category}`);
      return { category, count: res.data.total };
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const getProductsByCategory = createAsyncThunk<
  IProduct[],
  string,
  { rejectValue: string }
>(
  "categoriesSlice/getProductsByCategory",
  async (category, { rejectWithValue }) => {
    try {
      const res = await Fetch.get(`/products/category/${category}`);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

export const categoriesSlice = createSlice({
  name: "categoriesSlice",
  initialState,
  reducers: {
    addNewLocalCategory: (state, action: PayloadAction<string>) => {
      state.categoriesLocal.push(action.payload);
    },
    deleteLocalCategory: (state, action: PayloadAction<string>) => {
      state.categoriesLocal = state.categoriesLocal.filter(
        (cat) => cat !== action.payload
      );
    },
    deleteCategory: (state, action: PayloadAction<string>) => {
      state.categories = state.categories.filter(
        (cat) => cat !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllCategories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getAllCategories.fulfilled,
        (state, action: PayloadAction<string[]>) => {
          state.isLoading = false;
          state.categories = action.payload;
        }
      )
      .addCase(getAllCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as string) ||
          "something is Error in get all categories";
      })
      .addCase(getProductsByCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getProductsByCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload;
      })
      .addCase(getProductsByCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { addNewLocalCategory, deleteLocalCategory, deleteCategory } =
  categoriesSlice.actions;
export default categoriesSlice.reducer;
