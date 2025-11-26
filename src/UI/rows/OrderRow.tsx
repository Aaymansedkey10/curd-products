import type { IOrder } from "@/types/Order"
import InfoButton from "../buttons/InfoButton";
import EditButton from "../buttons/EditButton";
import DeleteButton from "../buttons/DeleteButton";

interface IOrderRowProps {
  order: IOrder;
  index: number;
  showToast: () => void;
}

const OrderRow = ({ order, index , showToast }: IOrderRowProps) => {
    // status colors 
    const statusColor: Record<string, string> = {
      pending:"text-yellow-600",
      shipped:"text-blue-secondary",
      delivered:"text-green-600",
      cancelled:"text-red-600"
    }
  return (
    <tr className="hover:bg-gray-50" key={order.id}>
      <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
        <span className="line-clamp-1">{index + 1}</span>

      </td>
      <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
        <span className="line-clamp-1">{order.userName}</span>
      </td>
      <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
        <span className="line-clamp-1">{order.email}</span>
      </td>
      <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
        <span className="line-clamp-1">{order.address}</span>
      </td>
      <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
        <span className="line-clamp-1">{order.products.length}</span>
      </td>
      <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
        <span className="line-clamp-1">${order.total.toFixed(2)}</span>
      </td>
      <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
        <span
          className={` text-[15px] font-semibold rounded py-1 px-2 inline-block text-center
                                ${statusColor[order.status || ""]}`}
        >
          {order.status}
        </span>
      </td>
      <td className="px-2 py-1 md:px-4 md:py-2 border-b flex items-center justify-center gap-2">
        <InfoButton path={`order-details/${order.id}`} title="order" />
        <EditButton path={`edit-order/${order.id}`} />
        <DeleteButton onDelete={showToast} title="order" />
      </td>
    </tr>
  )
}

export default OrderRow
