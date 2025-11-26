export interface IOrderProduct {
  productId: number;
  title: string;
  quantity: number;
  price: number;
  brand: string;
  category: string;
}

export interface IOrder {
  id: number | null;
  userId: number | null;
  userName: string;
  email: string;
  address: string;
  products: IOrderProduct[];
  total: number;
  status: "pending" | "shipped" | "delivered" | "cancelled" | string;
  createdAt: string;
  updatedAt: string;
}


export interface IOrderState {
  isLoading: boolean;
  orders: IOrder[];
  singleOrder: IOrder | null;
  error: string | null;
}