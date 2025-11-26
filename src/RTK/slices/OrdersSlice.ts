import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IOrder } from "@/types/Order";
import { orders } from "@/data/Orders";

export interface IOrderState {
  orders: IOrder[];
  singleOrder: IOrder | null;
}

const initialState: IOrderState = {
  orders: orders,
  // orders:[],
  singleOrder: null,
};

export const OrdersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    getAllOrders: (state) => {
      state.orders;
    },
    addNewOrder: (state, action: PayloadAction<IOrder>) => {
      state.orders.push(action.payload);
    },
    getSingleOrder: (state, action: PayloadAction<number>) => {
      state.singleOrder =
        state.orders.find((order) => order.id === action.payload) || null;
    },
    updateOrder: (state, action: PayloadAction<IOrder>) => {
      const index = state.orders.findIndex((o) => o.id === action.payload.id);
      if (index !== -1) {
        state.orders[index] = action.payload;
        if (state.singleOrder?.id === action.payload.id) {
          state.singleOrder = action.payload;
        }
      }
    },
    deleteOrder: (state, action: PayloadAction<number>) => {
      state.orders = state.orders.filter(
        (order) => order.id !== action.payload
      );
    },
  },
});

export const {
  getAllOrders,
  getSingleOrder,
  addNewOrder,
  updateOrder,
  deleteOrder,
} = OrdersSlice.actions;

export default OrdersSlice.reducer;
