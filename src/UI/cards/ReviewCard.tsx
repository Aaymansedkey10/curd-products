import { motion } from 'framer-motion'
import type { IProduct, IReview } from '@/types/Products'
import Rating from '../Rating'

const ReviewCard = ({ review, product }: { review: IReview, product: IProduct }) => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      key={review.date}
      className="bg-gray-200 border mt-2 p-3 rounded-md cursor-pointer">
      <div className="flex items-end justify-between">
        <div className="flex flex-col items-start">
          <h6 className="font-bold">{review.reviewerName}</h6>
          <p>{review.comment}</p>
          <p>{review.date}</p>
        </div>
        <Rating product={product} />
      </div>
    </motion.div>
  )
}

export default ReviewCard
