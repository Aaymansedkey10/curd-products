import { useAppDispatch, useAppSelector } from "@/RTK/hooks/hook";
import { deleteOrder, getAllOrders } from "@/RTK/slices/OrdersSlice";
import TableSkeleton from "@/UI/skeletons/TableSkeleton";
import type { IOrder } from "@/types/Order";
import AddButton from "@/UI/buttons/AddButton";
import BreadCrumb from "@/UI/BreadCrumb";
import PaginationButtons from "@/UI/buttons/PaginationButtons";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet-async";
import OrderRow from "@/UI/rows/OrderRow";

const OrdersPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const location = useLocation();
  const paths = location.pathname.split("/");

  const { orders } = useAppSelector((state) => state.orders);
  const dispatch = useAppDispatch();

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [ordersPerPage, setOrdersPerPage] = useState<number>(5);

  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders =
    orders.length > ordersPerPage
      ? orders.slice(indexOfFirstOrder, indexOfLastOrder)
      : orders;
  const totalPages = Math.ceil(orders.length / ordersPerPage);

  //  get all orders
  useEffect(() => {
    dispatch(getAllOrders())
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }, [dispatch]);


  //The function for deleting the Order
  const handleDeleteOrder = (id: number, tId: string) => {
    dispatch(deleteOrder(id));
    toast.success(`Order #${id} is deleted successfully!`)
    toast.dismiss(tId);
  }
  // the function for close toast
  const handleCloseToast = (tId: string) => {
    toast.dismiss(tId)
  }

  // the function for show toast when click the delete button
  const handleShowToast = (orderId: number, userName: string) => {
    toast((t) => (
      <div className="w-full">
        <p className="text-[15px]">Are You sure to delete Order of <span className="font-semibold text-red-600 ml-1 inline-block">{userName}</span> ?</p>
        <div className="flex items-center justify-between mt-6">
          <button
            className="bg-blue-secondary py-1 px-6 text-white rounded cursor-pointer"
            onClick={() => handleDeleteOrder(orderId, t.id)}>
            Yes</button>
          <button
            className="bg-red-600 py-1 px-6 text-white rounded cursor-pointer"
            onClick={() => handleCloseToast(t.id)}>Cancel</button>
        </div>
      </div>
    ),
    )
  };

  if (isLoading) return <TableSkeleton cols={8} rows={10} />;
  return (
    <>
      <Helmet>
        <title>Orders | Admin Dashboard</title>
        <meta name="description" content="Manage and review customer orders from the admin dashboard. View order details, edit statuses, and delete or add new orders easily." />
        <meta
          name="keywords"
          content="admin, dashboard, orders, ecommerce, management, edit, delete"
        />
        <meta name="author" content="Admin" />
        <meta property="og:title" content="Orders | Admin Dashboard" />
        <meta
          property="og:description"
          content="View, manage, and control all customer orders from the Admin Dashboard."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://localhost:5173/orders" />
      </Helmet>
      <div className="orders-table">
        <div className="flex items-center justify-between mb-3">
          <BreadCrumb paths={paths} />
          {
            currentOrders.length >= ordersPerPage &&
            <div>
              <select
                title="per products of page"
                name="perProductsOfPage"
                id="perProductsOfPage"
                className="mt-0.5 px-4 py-2 text-[12px] md:text-l font-bold w-full rounded border-blue-secondary border shadow-sm sm:text-sm"
                onChange={(e) => setOrdersPerPage(Number(e.target.value))}
                value={ordersPerPage}
              >
                {[5, 10, 15, 20, 25, 30].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>
          }
        </div>

        {/* Table */}
        <div className="flex-1 overflow-x-auto w-full">
          {
            currentOrders.length > 0 ? (
              <table className="border-collapse w-full">
                <thead className="bg-gray-100 text-gray-700">
                  <tr>
                    <th className="px-2 py-1 md:px-4 md:py-2 border-b">No.</th>
                    <th className="px-2 py-1 md:px-4 md:py-2 border-b">Name</th>
                    <th className="px-2 py-1 md:px-4 md:py-2 border-b">Email</th>
                    <th className="px-2 py-1 md:px-4 md:py-2 border-b">Address</th>
                    <th className="px-2 py-1 md:px-4 md:py-2 border-b">Products</th>
                    <th className="px-2 py-1 md:px-4 md:py-2 border-b">Total ($)</th>
                    <th className="px-2 py-1 md:px-4 md:py-2 border-b">Status</th>
                    <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {currentOrders.map((order: IOrder, index: number) => (
                    <OrderRow index={index} order={order} showToast={() => handleShowToast(order.id!, order.userName!)} />
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="text-center text-red-500 h-screen">No Orders are available.</p>
            )
          }
        </div>

        {/* Pagination buttons */}
        <PaginationButtons
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
        />
        <AddButton path="add" />
      </div>
    </>
  );
};

export default OrdersPage;
