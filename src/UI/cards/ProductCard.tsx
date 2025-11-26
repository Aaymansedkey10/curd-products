import { motion } from "framer-motion";
import type { IProduct } from '@/types/Products';
import { useNavigate } from "react-router-dom";
const ProductCard = ({ product }: { product: IProduct }) => {
    const navigate = useNavigate();

    const handleProductDetails = () => {
        navigate(`/products/product-details/${product.id}`)
    }
    return (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="border rounded-md shadow-md cursor-pointer"
            title={`product-details-${product.id}`}
            onClick={handleProductDetails}
        >
            <img
                src={product.images && product.images[0]}
                alt={product.title}
                className="h-[250px] w-full object-contain bg-white rounded-t-md"
                loading="lazy"
            />

            <div className="flex justify-between gap-4 text-sm p-3 border-t border-gray-200">
                <div>
                    <h3 className="text-gray-900 font-bold">
                        {product.title}
                    </h3>

                    <p className="mt-1.5 text-xs text-pretty text-gray-500 line-clamp-">
                        {product.description}
                    </p>
                </div>
                <div className="flex flex-col space-y-4">
                    <p className="text-gray-900 font-bold">${product.price}</p>
                    <p className="text-gray-900 font-bold line-clamp-1">{product.category}</p>
                </div>
            </div>
        </motion.div>
    )
}

export default ProductCard