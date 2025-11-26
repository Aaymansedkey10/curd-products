import { useAppDispatch, useAppSelector } from '@/RTK/hooks/hook';
import { deleteProduct, deleteProductLocal, getAllProducts } from '@/RTK/slices/ProductsSlice';
import TableSkeleton from '@/UI/skeletons/TableSkeleton';
import type { IProduct } from '@/types/Products'
import AddButton from '@/UI/buttons/AddButton';
import BreadCrumb from '@/UI/BreadCrumb';
import PaginationButtons from '@/UI/buttons/PaginationButtons';
import { useEffect, useState, type ChangeEvent } from 'react';
import { useLocation } from 'react-router-dom';
import Search from '@/UI/form/Search';
import Select from '@/UI/form/Select';
import toast from 'react-hot-toast';
import ProductRow from '@/UI/rows/ProductRow';
import { Helmet } from 'react-helmet-async';

const ProductsTable = () => {
    const location = useLocation();
    const paths = location.pathname.split("/");
    const [filterProducts, setFilterProducts] = useState<IProduct[]>([]);
    const { products, localProducts, isLoading, error } = useAppSelector(state => state.products);
    const dispatch = useAppDispatch();
    const mergedProducts = [...localProducts, ...products];
    const [query, setQuery] = useState("")

    const displayedProducts =
        filterProducts.length > 0 ? filterProducts : mergedProducts;

    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage, setProductsPerPage] = useState(5)
    const lastIndex = currentPage * productsPerPage;
    const firstIndex = lastIndex - productsPerPage;
    const currentProductsPerPage = displayedProducts.slice(firstIndex, lastIndex);
    const totalPages = Math.ceil(displayedProducts.length / productsPerPage);

    // get all products.
    useEffect(() => {
        dispatch(getAllProducts());
    }, [dispatch]);

    // The function for selecting the value of Product per page.
    const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setProductsPerPage(Number(e.target.value))
    }

    // function for handling the search in the products table have 0ne argument (event from input of type text)
    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);
        if (value.trim()) {
            setFilterProducts(
                mergedProducts.filter((product) =>
                    product.title?.toLowerCase().includes(value.toLowerCase()) ||
                    product.description?.toLowerCase().includes(value.toLowerCase())
                )
            );
        } else {
            setFilterProducts(mergedProducts); // show all when input is empty
        }
    };
    //The function for deleting the product
    const handleDeletingProduct = (id: number, isLocal: boolean, tId: string) => {
        if (isLocal) {
            dispatch(deleteProductLocal(id));
            toast.success(`product #${id} is deleted successfully!`)
            toast.dismiss(tId);
        } else {
            dispatch(deleteProduct(id));
            toast.success(`product #${id} is deleted successfully!`)
            toast.dismiss(tId);
        }
    }
    // the function for closing the toast
    const handleCloseToast = (tId: string) => {
        toast.dismiss(tId)
    }
    // the function for opening the toast
    const handleShowToast = (id: number, isLocal: boolean) => {
        toast((t) => (
            <div className="w-full">
                <p className="text-[17px]">Are You sure to delete product<span className="font-bold text-red-600 ml-1 inline-block">#{id}</span> ?</p>
                <div className="flex items-center justify-between mt-6">
                    <button
                        className="bg-blue-secondary py-1 px-6 text-white rounded cursor-pointer"
                        onClick={() => handleDeletingProduct(id, isLocal, t.id)}>
                        Yes</button>
                    <button
                        className="bg-red-600 py-1 px-6 text-white rounded cursor-pointer"
                        onClick={() => handleCloseToast(t.id)}>Cancel</button>
                </div>
            </div>
        ),
        )
    };

    const handleRestQuery = () => {
        setQuery("");
        setFilterProducts(mergedProducts)
    }
    if (error) return <p>{error}</p>
    if (isLoading) return <TableSkeleton cols={7} rows={10} />
    return (
        <>
            <Helmet>
                <title>Products | Admin Dashboard</title>
                <meta name="description" content="Manage and review customer products from the admin dashboard. View order details, edit statuses, and delete or add new products easily." />
                <meta
                    name="keywords"
                    content="admin, dashboard, products, ecommerce, management, edit, delete"
                />
                <meta name="author" content="Admin" />
                <meta property="og:title" content="Products | Admin Dashboard" />
                <meta
                    property="og:description"
                    content="View, manage, and control all customer products from the Admin Dashboard."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://localhost:5173/products" />
            </Helmet>
            <div className="products-page">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                    <BreadCrumb paths={paths} />
                    <Select
                        title="per products of page"
                        name="perProductsOfPage"
                        id="perProductsOfPage"
                        value={productsPerPage}
                        changeSelectFunc={(e) => handleSelectChange(e)}
                        options={[5, 10, 15, 20, 25]}
                    />
                </div>
                {/* content */}
                <div className="content">
                    {
                        currentProductsPerPage && currentProductsPerPage.length > 0 ? (
                            <>
                                <Search
                                    handleSearch={(e) => handleSearch(e)}
                                    value={query}
                                    handleReset={handleRestQuery}
                                />
                                <div className="w-full overflow-x-auto">
                                    <table className="min-w-full table-auto border-collapse shadow-sm">
                                        <thead className="bg-gray-100 text-gray-700">
                                            <tr>
                                                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">No.</th>
                                                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                                                    <span className="line-clamp-1">Title</span>
                                                </th>
                                                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                                                    <span className="line-clamp-1">Description</span>
                                                </th>
                                                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                                                    <span className="line-clamp-1">Category</span>
                                                </th>
                                                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                                                    <span className="line-clamp-1">Price ($) </span>
                                                </th>
                                                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                                                    <span className="line-clamp-1">Brand</span>
                                                </th>
                                                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                                                    <span className="line-clamp-1">Actions</span>
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentProductsPerPage.map((product: IProduct, index: number) => (
                                                <ProductRow key={`${product.id} - ${index + 1}`} firstIndex={firstIndex} product={product} index={index} showToast={() => handleShowToast(product.id!, product.id! < 0)} />
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        ) : (
                            <p>No Product is available</p>
                        )
                    }
                </div>

                {/* pagination buttons */}
                <PaginationButtons
                    totalPages={totalPages}
                    setCurrentPage={setCurrentPage}
                    currentPage={currentPage}
                />

                {/* add new product button  */}
                <AddButton path='add' />

            </div>
        </>
    )
}

export default ProductsTable