import { useAppDispatch, useAppSelector } from "@/RTK/hooks/hook";
import { getSingleOrder } from "@/RTK/slices/OrdersSlice";
import BreadCrumb from "@/UI/BreadCrumb";
import BackButton from "@/UI/buttons/BackButton";
import { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom"

const OrderDetails = () => {
    const params = useParams();
    const orderId = Number(params?.id);
    const location = useLocation();
    const paths = location.pathname.split("/");
    const { singleOrder } = useAppSelector(state => state.orders);
    const dispatch = useAppDispatch();

    useEffect(() => {
        // if (orderId) {
        dispatch(getSingleOrder(orderId))
        // }
    }, [orderId])

    return (
        <div className="order-details">
            <BreadCrumb paths={paths} />
            {/* Header */}
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6 mt-3">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Order #{singleOrder?.id}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                    <p>
                        <span className="font-semibold">Customer:</span> {singleOrder?.userName}
                    </p>
                    <p>
                        <span className="font-semibold">Email:</span> {singleOrder?.email}
                    </p>
                    <p>
                        <span className="font-semibold">Address:</span> {singleOrder?.address}
                    </p>
                    <p>
                        <span className="font-semibold">Status:</span>{" "}
                        <span
                            className={`px-2 py-1 rounded font-bold
                                 ${singleOrder?.status === "pending"
                                    ? "text-yellow-500"
                                    : singleOrder?.status === "shipped"
                                        ? "text-blue-secondary"
                                        : singleOrder?.status === "delivered"
                                            ? "text-green-600"
                                            : "text-red-600"
                                }`}
                        >
                            {singleOrder?.status}
                        </span>
                    </p>
                    <p>
                        <span className="font-semibold">Created At:</span>{" "}
                        {new Date(singleOrder?.createdAt!).toLocaleString()}
                    </p>
                    <p>
                        <span className="font-semibold">Updated At:</span>{" "}
                        {new Date(singleOrder?.updatedAt!).toLocaleString()}
                    </p>
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                    Products in this order
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-left text-sm">
                                <th className="px-4 py-2 border-b text-center">No.</th>
                                <th className="px-4 py-2 border-b text-center">Product</th>
                                <th className="px-4 py-2 border-b text-center">Brand</th>
                                <th className="px-4 py-2 border-b text-center">Category</th>
                                <th className="px-4 py-2 border-b text-center">Quantity</th>
                                <th className="px-4 py-2 border-b text-center">Price</th>
                                <th className="px-4 py-2 border-b text-center">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {singleOrder?.products.map((p, idx) => (
                                <tr key={p.productId} className="hover:bg-gray-50">
                                    <td className="px-4 py-2 border-b text-center">{idx + 1}</td>
                                    <td className="px-4 py-2 border-b text-center">{p.title}</td>
                                    <td className="px-4 py-2 border-b text-center">{p.brand}</td>
                                    <td className="px-4 py-2 border-b text-center">{p.category}</td>
                                    <td className="px-4 py-2 border-b text-center">{p.quantity}</td>
                                    <td className="px-4 py-2 border-b text-center">${p.price}</td>
                                    <td className="px-4 py-2 border-b text-center">
                                        ${p.quantity * p.price}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Total */}
                <div className="mt-6 text-right">
                    <p className="text-xl font-bold">
                        Total: <span className="text-blue-600">${singleOrder?.total.toFixed(2)}</span>
                    </p>
                </div>

            </div>
            {/* back */}
            <div className="mt-3 text-right">
                <BackButton />
            </div>
        </div>
    );
}

export default OrderDetails