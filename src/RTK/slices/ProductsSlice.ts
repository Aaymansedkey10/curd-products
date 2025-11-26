import { Fetch } from "@/hooks/Fetch";
import type { IProduct } from "@/types/Products";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

interface IProductsSlice {
  products: IProduct[];
  localProducts: IProduct[];
  searchProducts: IProduct[];
  total: number | null;
  product: IProduct | null;
  isLoading: boolean;
  error: string | null;
}
const initialState: IProductsSlice = {
  products: [],
  localProducts: JSON.parse(localStorage.getItem("localProducts") || "[]"),
  searchProducts: [],
  total: null,
  product: null,
  isLoading: false,
  error: null,
};

export const getAllProducts = createAsyncThunk<IProduct[]>(
  "ProductsSlice/getAllProducts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await Fetch.get("/products?limit=80");
      return res.data.products as IProduct[];
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to fetch products");
    }
  }
);

export const getSingleProduct = createAsyncThunk<
  IProduct,
  number,
  { rejectValue: string }
>("ProductsSlice/getSingleProduct", async (id, { rejectWithValue }) => {
  try {
    const res = await Fetch.get(`/products/${id}`);
    return res.data as IProduct;
  } catch (err: any) {
    return rejectWithValue(err.message || "Failed to fetch single product");
  }
});

export const getSearchProducts = createAsyncThunk<
  IProduct[],
  string,
  { rejectValue: string }
>("ProductsSlice/getSearchProducts", async (query, { rejectWithValue }) => {
  try {
    const res = await Fetch.get(`/products/search?q=${query}`);
    return res.data.products as IProduct[];
  } catch (err: any) {
    return rejectWithValue(err.message || "Failed to fetch search products");
  }
});

// export const getProductsPagination = createAsyncThunk<
//   { products: IProduct[]; total: number },
//   { page: number; limit: number },
//   { rejectValue: string }
// >(
//   "ProductsSlice/getProductsPagination",
//   async ({ page, limit }, { rejectWithValue }) => {
//     try {
//       const skip = (page - 1) * limit;
//       const res = await Fetch.get(`/products?limit=${limit}&skip=${skip}`);
//       return { products: res.data.products, total: res.data.total };
//     } catch (err: any) {
//       return rejectWithValue(
//         err.message || "Failed to fetch paginated products"
//       );
//     }
//   }
// );

export const addNewProduct = createAsyncThunk(
  "ProductsSlice/addNewProduct",
  async (newProduct: IProduct, { rejectWithValue }) => {
    try {
      const res = await Fetch.post("/products/add", newProduct);
      console.log(res.data);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.message as string);
    }
  }
);

export const updateProduct = createAsyncThunk<
  IProduct,
  { id: number; updated: Partial<IProduct> },
  { rejectValue: string }
>(
  "ProductsSlice/updateProduct",
  async ({ id, updated }, { rejectWithValue }) => {
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      if (!res.ok) {
        return rejectWithValue(`Failed to update product: ${res.status}`);
      }

      const data: IProduct = await res.json();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message || "An unexpected error occurred");
    }
  }
);


export const deleteProduct = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("ProductsSlice/deleteProducts", async (id, { rejectWithValue }) => {
  try {
    Fetch.delete(`/products/${id}`);
    return id;
  } catch (err: any) {
    return rejectWithValue(
      err.message || `something was wrang in the delete product ${id}`
    );
  }
});

// add product locally
const saveLocalProducts = (products: IProduct[]) => {
  localStorage.setItem("localProducts", JSON.stringify(products));
};

export const ProductsSlice = createSlice({
  name: "ProductsSlice",
  initialState,
  reducers: {
    addProductLocalStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    addProductLocalSuccess: (state, action: PayloadAction<IProduct>) => {
      state.isLoading = false;
      state.localProducts = [action.payload, ...state.products];
      saveLocalProducts(state.localProducts);
    },
    addProductLocalFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    getSingleLocalProduct: (state, action: PayloadAction<number>) => {
      state.product =
        state.localProducts.find((pro) => pro.id === action.payload) ?? null;
    },
    deleteProductLocal: (state, action: PayloadAction<number>) => {
      state.localProducts = state.localProducts.filter(
        (p) => p.id !== action.payload
      );
      saveLocalProducts(state.localProducts);
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(getAllProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getAllProducts.fulfilled,
        (state, action: PayloadAction<IProduct[]>) => {
          state.isLoading = false;
          state.products = action.payload;
        }
      )
      .addCase(getAllProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getSingleProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getSingleProduct.fulfilled,
        (state, action: PayloadAction<IProduct>) => {
          state.isLoading = false;
          state.product = action.payload;
        }
      )
      .addCase(getSingleProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getSearchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        getSearchProducts.fulfilled,
        (state, action: PayloadAction<IProduct[]>) => {
          state.isLoading = false;
          state.searchProducts = action.payload;
        }
      )
      .addCase(getSearchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(addNewProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        addNewProduct.fulfilled,
        (state, action: PayloadAction<IProduct>) => {
          state.isLoading = false;
          state.products.push(action.payload);
        }
      )
      .addCase(addNewProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) ?? "Something went wrong";
      })
      .addCase(updateProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        updateProduct.fulfilled,
        (state, action: PayloadAction<IProduct>) => {
          state.isLoading = false;
          const updatedProduct = action.payload;
          const index = state.products.findIndex(
            (p) => p.id === updatedProduct.id
          );
          if (index !== -1) {
            state.products[index] = updatedProduct;
          }
        }
      )
      .addCase(
        updateProduct.rejected,
        (state, action: PayloadAction<string | undefined>) => {
          state.isLoading = false;
          state.error = action.payload ?? "Something went wrong";
        }
      )
      .addCase(deleteProduct.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        deleteProduct.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.isLoading = false;
          state.products = state.products.filter(
            (p) => p.id !== action.payload
          );
        }
      )
      .addCase(deleteProduct.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      }),
});

export default ProductsSlice.reducer;
export const {
  addProductLocalStart,
  addProductLocalSuccess,
  addProductLocalFailure,
  getSingleLocalProduct,
  deleteProductLocal,
} = ProductsSlice.actions;
