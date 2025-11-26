import { useAppDispatch, useAppSelector } from '@/RTK/hooks/hook';
import { getProductsByCategory } from '@/RTK/slices/CategoriesSlice';
import CardSkeleton from '@/UI/skeletons/CardSkeleton';
import BreadCrumb from '@/UI/BreadCrumb';
import ProductCard from '@/UI/cards/ProductCard';
import { useEffect } from 'react';
import {  useLocation, useParams } from 'react-router-dom'
import BackButton from '@/UI/buttons/BackButton';
import type { IProduct } from '@/types/Products';

const CategoryDetails = () => {
  const params = useParams();
  const categoryName = params?.category;
  const location = useLocation();
  const paths = location.pathname.split("/");

  const { isLoading, products, error } = useAppSelector(state => state.categories);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (categoryName) {
      dispatch(getProductsByCategory(categoryName));
    }
  }, [categoryName, dispatch]);

  if (error) return <p className="text-red-500">{error}</p>;
  const productsByCategory = products?.products || [];

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap">
        <BreadCrumb paths={paths} />
        <h2 className="text-[18px] mt-3 md:mt-0">
          The <span className="font-bold">{categoryName}</span> has{" "}
          <span className="font-bold">{productsByCategory.length}</span> products.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, index) => (
            <CardSkeleton key={index} />
          ))
        ) : productsByCategory.length > 0 ? (
          productsByCategory.map((product: IProduct) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-10">
            The <span className="font-semibold">{categoryName}</span> doesn’t have any products.
          </div>
        )}

      </div>
      <div className="text-end mt-4">
        <BackButton />
      </div>
    </div>
  );
};


export default CategoryDetails