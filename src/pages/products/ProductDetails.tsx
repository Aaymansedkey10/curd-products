import BreadCrumb from "@/UI/BreadCrumb";
import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { DetailsSkeleton } from "@/UI/skeletons/DetailsSkeleton";
import { useAppDispatch, useAppSelector } from "@/RTK/hooks/hook";
import { getSingleLocalProduct, getSingleProduct } from "@/RTK/slices/ProductsSlice";
import BackButton from "@/UI/buttons/BackButton";
import type { IReview } from "@/types/Products";
import ReviewCard from "@/UI/cards/ReviewCard";

const ProductDetails = () => {
  const [showMore, setShowMore] = useState<boolean>(true);
  const params = useParams();
  const productId = Number(params?.id);
  const location = useLocation();
  const paths = location.pathname.split("/");
  const { product, isLoading, error } = useAppSelector((state) => state.products);
  const dispatch = useAppDispatch();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-100, 100], [-180, 180]);

  useEffect(() => {
    if (!isNaN(productId)) {
      if (productId > 0) {
        dispatch(getSingleProduct(productId))
      } else {
        dispatch(getSingleLocalProduct(productId))
      }
    }
  }, [productId, dispatch]);


  if (isLoading) return <DetailsSkeleton />
  if (error) return <p>{error}</p>
  return (
    <div className="product-details">
      <BreadCrumb paths={paths} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-5">
        <h3 className="block md:hidden text-xl font-bold text-center mb-3">
          Details for
          <span className="text-blue-secondary"> {product?.title}</span>
        </h3>
        {/* product image */}
        <div className="product-image">
          <motion.img
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.04 }}
            drag
            style={{ x, rotate }}
            dragConstraints={{ top: 10, bottom: 10, right: 10, left: 10 }}
            transition={{ duration: 1, ease: "linear" }}
            src={product?.images?.[0]}
            alt={product?.title}
            className="w-96 mx-auto object-cover bg-transparent cursor-pointer"
          />

        </div>

        {/* product details */}
        <div className="product-details">
          <h3 className="md:block hidden text-xl font-bold text-center mb-3">
            Details for
            <span className="text-blue-secondary"> {product?.title}</span>
          </h3>

          <div className="flex flex-col items-start gap-3">
            <div className="text-xl">
              <span className="font-bold mr-2">title:</span> {product?.title}.
            </div>
            <div className="text-xl flex items-center gap-2 flex-wrap">
              <span className="inline-block font-bold m-0 p-0 ">description:</span>
              <span className={`inline-block m-0 p-0 ${showMore ? "truncate w-[7rem]  md:w-[17rem]" : " "}`}>
                {product?.description}
              </span>
              <button
                className={`font-medium text-blue-secondary`}
                onClick={() => setShowMore(!showMore)}>
                {showMore ? "read more" : "show less"}
              </button>
            </div>
            <div className="text-xl">
              <span className="font-bold mr-2">category:</span>
              <span>
                {product?.category}
              </span>
            </div>
            <div className="text-xl">
              <span className="font-bold mr-2">Brand:</span> {product?.brand || product?.category}
            </div>
            <div className="text-xl">
              <span className="font-bold mr-2">price:</span> $ {product?.price}
            </div>
            <div className="text-xl">
              <span className="font-bold mr-2">warranty information:</span>{" "}
              {product?.warrantyInformation}
            </div>
          </div>
        </div>
      </div>
      {/* reviews */}
      <div className="reviews mt-5">
        <h3 className="text-xl font-bold text-start mb-3">
          Reviews for
          <span className="text-blue-secondary"> {product?.title}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
          {
            product?.reviews &&
            product.reviews.length > 0 &&
            product.reviews.map((review: IReview) =>
              <ReviewCard key={review.date} review={review} product={product} />
            )
          }

        </div>
      </div>
      {/* back button  */}
      <div className="text-end mt-4">
        <BackButton />
      </div>
    </div>
  );
};

export default ProductDetails;
