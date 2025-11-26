import type { IOrderProduct } from "@/types/Order";
import type { IProduct } from "@/types/Products";
import { useState } from "react";

interface ICardAddOrderProps {
    product: IProduct;
    onAdd: (product: IOrderProduct) => void;
}

const CardAddOrder = ({ product, onAdd }: ICardAddOrderProps) => {
    const [quantity, setQuantity] = useState<number>(1);

    const handleAddClick = () => {
        onAdd({
            productId: product.id!,
            title: product.title!,
            category: product.category!,
            brand: product.brand!,
            price: product.price!,
            quantity,
        });
        setQuantity(1);
    };

    return (
        <div className="card-add-order w-full bg-white shadow-md p-2 rounded-md mb-3">
            <div className="grid grid-cols-2 gap-2 w-full md:gap-1 space-y-2">
                <span className="truncate inline-block">{product.title}</span>
                <span className="text-end font-semibold">${product.price}</span>
                <label className="flex">Quantity:</label>
                <input
                    type="number"
                    title={`product ${product.title} quantity`}
                    className="border border-blue-secondary rounded px-2 py-1"
                    placeholder="product quantity"
                    value={quantity}
                    onChange={(e) => setQuantity((prev) => prev + Number(e.target.value))}
                    min={1}
                />
            </div>
            <button
                type="button"
                onClick={handleAddClick}
                className="mx-auto w-full mt-2 bg-blue-secondary text-white px-2 py-1 rounded hover:bg-blue-primary transition-all duration-300"
            >
                Add
            </button>
        </div>
    );
};

export default CardAddOrder;
