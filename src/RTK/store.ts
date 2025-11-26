import { configureStore } from "@reduxjs/toolkit";
import ProductsReducer from "@/RTK/slices/ProductsSlice";
import categoriesReducer from "@/RTK/slices/CategoriesSlice";
import sidebarReducer from "@/RTK/slices/SidebarSlice";
import orderReducer from "@/RTK/slices/OrdersSlice";
import teamReducer from "@/RTK/slices/TeamSlice";
import authReducer from "@/RTK/slices/AuthSlice";
export const store = configureStore({
  reducer: {
    sidebar: sidebarReducer,
    products: ProductsReducer,
    categories: categoriesReducer,
    orders: orderReducer,
    team: teamReducer,
    auth : authReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
