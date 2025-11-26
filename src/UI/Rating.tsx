import type { IProduct } from '@/types/Products';
import { Star } from 'lucide-react';

const Rating = ({ product }: { product: IProduct }) => {
    // average rating
    const averageRating =
        product?.reviews && product.reviews.length > 0
            ? product.reviews.reduce((acc: number, r: any) => acc + r.rating, 0) /
            product.reviews.length
            : 0;
    return (
        <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
                <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.round(averageRating)
                        ? "text-yellow-500 fill-yellow-400"
                        : "text-gray-300"
                        }`}
                />
            ))}
            <span className="ml-2 text-sm text-gray-500">
                ({averageRating.toFixed(1)})
            </span>
        </div>
    )
}

export default Rating
