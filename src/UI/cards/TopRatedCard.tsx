
import type { IProduct } from '@/types/Products'
import InfoButton from '../buttons/InfoButton'
import Rating from '../Rating'
import {motion } from 'framer-motion'

const TopRatedCard = ({ product }: { product: IProduct }) => {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{
        scale: 1.02,
        boxShadow:" rgba(100, 100, 111, 0.2) 0px 7px 29px 0px"
      }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex items-center justify-between border border-gray-100 rounded-md p-2 cursor-pointer shadow-md">
      <p className="w-[100px] md:w-[200px] line-clamp-1">{product.title}</p>
      <Rating product={product} />
      <InfoButton path={`product-details/${product.id}`} title='product' />
    </motion.div>
  )
}

export default TopRatedCard
