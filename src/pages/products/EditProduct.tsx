import { useAppDispatch, useAppSelector } from '@/RTK/hooks/hook';
import { getSingleProduct, updateProduct } from '@/RTK/slices/ProductsSlice';
import type { IProduct } from '@/types/Products';
import BreadCrumb from '@/UI/BreadCrumb';
import Input from '@/UI/form/FormField';
import FormSkeleton from '@/UI/skeletons/FormSkeleton';
import SubmitButton from '@/UI/buttons/SubmitButton';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom'

const EditProduct = () => {
    const param = useParams();
    const productId = Number(param?.id);
    const location = useLocation();
    const paths = location.pathname.split("/");
    const { isLoading, error, product } = useAppSelector(state => state.products);
    const dispatch = useAppDispatch();
    const [productInfo, setProductInfo] = useState<IProduct>({});
    const navigate = useNavigate();
    // console.log(product)
    useEffect(() => {
        if (productId < 0) {
            console.log("product is local")
        } else {
            dispatch(getSingleProduct(productId));
        }
    }, [productId]);
    useEffect(() => {
        if (product) {
            setProductInfo({
                id: product.id,
                title: product.title,
                brand: product.brand,
                category: product.category,
                description: product.description,
                images: product.images,
                availabilityStatus: product.availabilityStatus,
                dimensions: product.dimensions,
                price: product.price,
                returnPolicy: product.returnPolicy,
                stock: product.stock,
                weight: product.weight,
                discountPercentage: product.discountPercentage
            })
        }
    }, [dispatch, productId, product])

    const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProductInfo((prev) => {
            if (name === "price" || name === "stock") {
                return { ...prev, [name]: Number(value) };
            }
            if (name === "image") {
                return { ...prev, images: [value] };
            }
            return { ...prev, [name]: value };
        })
    }

    const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch(updateProduct({
            id: product?.id!,
            updated: productInfo
        }))
        navigate("/products");
    }

    if (error) return <p>{error}</p>
    if (isLoading) return <FormSkeleton />
    return (
        <div className="edit-product">
            <div>
                <BreadCrumb paths={paths} />
            </div>
            <div>
                <form onSubmit={(e) => handleFormSubmit(e)} className="space-y-3.5">
                    {/* title */}
                    <Input inputId="product-info-title" label="title" name="title" placeholder="product title ..." type="text" value={productInfo.title!} onChangeFunc={(e) => handleChanges(e)} />
                    {/* description */}
                    <label htmlFor="product-description" className="mb-1 inline-block font-bold capitalize">description</label>
                    <textarea
                        cols={20}
                        rows={5}
                        name="description"
                        id="product-description"
                        className="w-full px-4 py-1 border border-gray-300 rounded-lg bg-white  text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-secondary focus:border-blue-secondary
                        appearance-none cursor-pointer"
                        placeholder="Product description"
                        onChange={(e) => handleChanges(e)}
                        value={productInfo.description}
                    />
                    {/* price */}
                    <Input inputId="product-info-price" label="Price ($)" name="price" placeholder="product price ..." type="number"
                        value={productInfo.price!} onChangeFunc={(e) => handleChanges(e)} />
                    {/* brand */}
                    <Input inputId="product-info-brand" label="Brand" name="brand" placeholder="product brand ..." type="text" value={productInfo.brand!} onChangeFunc={(e) => handleChanges(e)} />
                    {/* category */}
                    <Input inputId="product-info-category" label="category" name="category" placeholder="product category ..." type="text" value={productInfo.category!} onChangeFunc={(e) => handleChanges(e)} />
                    {/* availabilityStatus */}
                    <Input inputId="product-info-availability-Status" label="Availability Status" name="availabilityStatus" placeholder="product Availability Status ..." type="text" value={productInfo.availabilityStatus!} onChangeFunc={(e) => handleChanges(e)} />
                    {/* returnPolicy */}
                    <Input inputId="product-info-return-policy" label="return policy" name="returnPolicy" placeholder="product return policy ..." type="text" value={productInfo.returnPolicy!} onChangeFunc={(e) => handleChanges(e)} />
                    {/* stock */}
                    <Input inputId="product-info-stock" label="Stock" name="stock" placeholder="product stock ..." type="text" value={productInfo.stock!} onChangeFunc={(e) => handleChanges(e)} />
                    {/* weight */}
                    <Input inputId="product-info-weight" label="weight" name="weight" placeholder="product weight ..." type="text" value={productInfo.weight!} onChangeFunc={(e) => handleChanges(e)} />
                    {/* discountPercentage */}
                    <Input inputId="product-info-discount-percentage" label="discount percentage" name="discountPercentage" placeholder="product discount percentage ..." type="text" value={productInfo.discountPercentage!} onChangeFunc={(e) => handleChanges(e)} />

                    <SubmitButton isLoading={isLoading} />
                </form>
            </div>
        </div>
    )
}

export default EditProduct
