import { availabilityStatus } from '@/data/availabilityStatus';
import { useAppDispatch, useAppSelector } from '@/RTK/hooks/hook';
import { getAllCategories } from '@/RTK/slices/CategoriesSlice';
import { addProductLocalFailure, addProductLocalStart, addProductLocalSuccess } from '@/RTK/slices/ProductsSlice';
import type { IProduct } from '@/types/Products';
import BreadCrumb from '@/UI/BreadCrumb';
import FormField from '@/UI/form/FormField';
import Select from '@/UI/form/Select';
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form"

const AddNewProduct = () => {
    const location = useLocation();
    const paths = location.pathname.split("/");
    // const [formData, setFormData] = useState<IProduct>({
    //     id: 0,
    //     title: "",
    //     description: "",
    //     price: 0,
    //     category: "",
    //     brand: "",
    //     images: [],
    //     warrantyInformation: "",
    //     stock: 0,
    //     availabilityStatus: "",
    // });
    const { categories } = useAppSelector(state => state.categories);
    const { isLoading } = useAppSelector(state => state.products)
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const { register, reset, handleSubmit, formState: { errors } } = useForm<IProduct>({
        defaultValues: {
            id: 0,
            title: "",
            description: "",
            price: 0,
            category: "",
            brand: "",
            images: [],
            warrantyInformation: "",
            stock: 0,
            availabilityStatus: "",
        }
    })

    useEffect(() => {
        dispatch(getAllCategories());
    }, [])

    const handleAddProduct = (newProduct: IProduct) => {
        try {
            dispatch(addProductLocalStart());
            dispatch(addProductLocalSuccess(newProduct));
        } catch (err: any) {
            dispatch(addProductLocalFailure(err.message));
        }
    };
    const handleFormSubmit = (data: any) => {
        const localProduct: IProduct = {
            ...data,
            id: Date.now() * -1,
        }
        handleAddProduct(localProduct);
        reset();
        navigate("/products")
    }

    return (
        <div className="add-new-product">
            <div className="mb-2">
                <BreadCrumb paths={paths} />
            </div>
            <div className="add-new-product-form">
                <p className="text-right font-semibold">(<span className="text-red-600 mx-1 font-bold">*</span>)Required</p>
                <form onSubmit={handleSubmit(handleFormSubmit)}>
                    <FormField
                        label="Title"
                        {...register("title", {
                            required: "product title is required",
                            minLength: {
                                value: 5,
                                message: "Title must be greater than 5 character"
                            },
                            pattern: {
                                value: /^[A-Za-z0-9\s]+$/, message: "title can only contain letters, numbers and spaces."
                            }
                        })}
                        type='text'
                        inputId="product-title"
                        placeholder="Product Title"
                        requiredField={true}
                    />
                    {errors.title && <p className="text-red-500 text-[13px] mb-3 p-0">{errors.title.message}</p>}
                    <div className="product-description-container">
                        <label htmlFor="product-description" className="mb-1 inline-block font-bold">description <span className="text-red-600 mx-1">*</span></label>
                        <textarea
                            cols={20}
                            rows={5}
                            {...register("description", {
                                required: "product description is required",
                                minLength: {
                                    value: 50,
                                    message: "The description must be at least 50 character."
                                }
                            })}
                            id="product-description"
                            className="w-full px-4 py-1 border border-gray-300 rounded-lg bg-white  text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-secondary focus:border-blue-secondary
                                appearance-none cursor-pointer"
                            placeholder="Product description"
                        />
                        {errors.description && <p className="text-red-500 text-[13px] mb-3 p-0">{errors.description.message}</p>}

                    </div>


                    <FormField
                        label="Price ($)"
                        {...register("price", {
                            required: "product price is required",
                            min: {
                                "value": 5,
                                "message": "the price must be at least 5 $"
                            }
                        }
                        )}
                        type='number'
                        inputId="product-price"
                        placeholder="Product price"
                        requiredField={true}
                    />
                    {errors.price && <p className="text-red-500 text-[13px] mb-3 p-0">
                        {errors.price.message}</p>
                    }

                    <Select
                        id="product-category"
                        {...register("category", { required: "product category is required" })}
                        title="product-category"
                        options={categories}
                        requiredField
                    />
                    {errors.category && <p className="text-red-500 text-[13px] mb-3 p-0">{errors.category.message}</p>}


                    <FormField
                        label="Brand"
                        {...register("brand", { required: "product brand is required" })}
                        type='text'
                        inputId="product-brand"
                        placeholder="Product Brand"
                        requiredField={true}
                    />
                    {errors.brand && <p className="text-red-500 text-[13px] mb-3 p-0">{errors.brand.message}</p>}

                    <FormField
                        label="Warranty information"
                        {...register("warrantyInformation", { required: "product warranty information is required" })}
                        type='text'
                        inputId="product-warranty-information"
                        placeholder="Product warranty information"
                        requiredField={true}
                    />
                    {errors.warrantyInformation && <p className="text-red-500 text-[13px] mb-3 p-0">{errors.warrantyInformation.message}</p>}

                    <Select
                        id="product-availabilityStatus"
                        {...register("availabilityStatus", { required: "product availability status is required" })}
                        title='select availability status'
                        options={availabilityStatus}
                        requiredField
                    />
                    {errors.availabilityStatus && <p className="text-red-500 text-[13px] mb-3 p-0">{errors.availabilityStatus.message}</p>}

                    <FormField
                        label="Stock"
                        {...register("stock", {
                            required: "product stock is required",
                            min: {
                                value: 4,
                                message: "the min value of stock is 4 products."
                            }
                        })}
                        type='number'
                        inputId="product-stock"
                        placeholder="Product stock"
                        requiredField={true}
                    />
                    {errors.stock && <p className="text-red-500 text-[13px] mb-3 p-0">{errors.stock.message}</p>}

                    <FormField
                        label="image"
                        {...register("images", { required: "product image is required" })}
                        type='text'
                        inputId="product-image"
                        placeholder="Product image"
                        requiredField={true}
                    />
                    {errors.images && <p className="text-red-500 text-[13px] mb-3 p-0">{errors.images.message}</p>}

                    <div className="form-submit-button text-center">
                        <button
                            type='submit'
                            disabled={isLoading}
                            className="bg-blue-secondary text-white font-bold py-1 px-4 rounded cursor-pointer hover:bg-blue-primary transition-all duration-300">
                            {isLoading ? "loading" : "submit"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddNewProduct