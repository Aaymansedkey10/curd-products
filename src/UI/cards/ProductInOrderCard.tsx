import type { IOrderProduct } from '@/types/Order'
import { Trash } from 'lucide-react';

interface IProductInOrderCard {
    product: IOrderProduct;
    deleteOrder: (productId: number) => void
}

const ProductInOrderCard = ({ product, deleteOrder }: IProductInOrderCard) => {
    return (
        < div className="grid grid-cols-3  mb-3 border border-blue-secondary px-3 py-1 rounded-md">
            <span>
                {product.title} (x{product.quantity})
            </span>
            <span className="text-center">${product.price * product.quantity}</span>
            <button type="button" title="delete order" className="p-2 w-fit ml-auto rounded-full text-sm bg-red-600 text-white hover:bg-red-700"
                onClick={() => deleteOrder(product.productId)}
            >
                <Trash size={15} />
            </button>
            {/* <DeleteButton title="delete order" onDelete={(e)=> handleDeleteOrder(p.productId , e)} /> */}
        </div>
    )
}

export default ProductInOrderCard
