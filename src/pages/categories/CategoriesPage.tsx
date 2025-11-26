import { useAppDispatch, useAppSelector } from '@/RTK/hooks/hook';
import { deleteCategory, deleteLocalCategory, getAllCategories } from '@/RTK/slices/CategoriesSlice';
import TableSkeleton from '@/UI/skeletons/TableSkeleton';
import AddButton from '@/UI/buttons/AddButton';
import BreadCrumb from '@/UI/BreadCrumb';
import PaginationButtons from '@/UI/buttons/PaginationButtons';
import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { useLocation } from 'react-router-dom';
import Select from '@/UI/form/Select';
import toast from 'react-hot-toast';
import CategoryRow from '@/UI/rows/CategoryRow';
import { Helmet } from 'react-helmet-async';

const CategoriesPage = () => {
    const location = useLocation();
    const paths = location.pathname.split("/");
    // the data from RTK
    const { isLoading, categories, categoriesLocal, error } = useAppSelector(state => state.categories)
    const dispatch = useAppDispatch();
    const mergedCategories = useMemo(
        () => [...categoriesLocal, ...categories],
        [categories , categoriesLocal]
    )
    // creation the pagination
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [categoriesPerPage, setCategoriesPerPage] = useState<number>(5);
    const { currentCategories, totalPages } = useMemo(() => {
        const lastIndex = currentPage * categoriesPerPage;
        const firstIndex = lastIndex - categoriesPerPage;
        return {
            currentCategories: mergedCategories.slice(firstIndex, lastIndex),
            totalPages: Math.ceil(mergedCategories.length / categoriesPerPage),
            firstIndex,
        };
    }, [mergedCategories, currentPage, categoriesPerPage]);

    // get data once only
    useEffect(() => {
        if (categories.length === 0) dispatch(getAllCategories());
    }, [dispatch, categories.length]);

    // the function for deleting the category 
    const handleDeletingCategory = useCallback((cat: string, tId: string) => {
        const categoryApiFounded = categories.includes(cat);
        if (categoryApiFounded) {
            dispatch(deleteCategory(cat));
        } else {
            dispatch(deleteLocalCategory(cat));
        }
        toast.success(`Category ${cat} deleted successfully!`);
        toast.dismiss(tId);
    }, [dispatch, categories]);
 
    // the function for showing the toast 
    const handleShowToast = useCallback((catName: string) => {
        toast((t) => (
            <div className="w-full">
                <p className="text-[17px]">
                    Are you sure to delete <span className="font-bold text-red-600">{catName}</span>?
                </p>
                <div className="flex items-center justify-between mt-6">
                    <button
                        className="bg-blue-secondary py-1 px-6 text-white rounded cursor-pointer"
                        onClick={() => handleDeletingCategory(catName, t.id)}>
                        Yes
                    </button>
                    <button
                        className="bg-red-600 py-1 px-6 text-white rounded cursor-pointer"
                        onClick={() => toast.dismiss(t.id)}>
                        Cancel
                    </button>
                </div>
            </div>
        ));
    }, [handleDeletingCategory]);
    // the function for select the change
    const handleSelectChange = useCallback((e: ChangeEvent<HTMLSelectElement>) => {
        setCategoriesPerPage(Number(e.target.value));
    }, []);
    if (isLoading) return <TableSkeleton cols={4} rows={10} />
    if (error) return <p>{error}</p>
    return (
        <>
            <Helmet>
                <title>Categories | Admin Dashboard </title>
                <meta name="description" content="Manage and review  categories from the admin dashboard. View order details, edit statuses, and delete or add new categories easily." />
                <meta
                    name="keywords"
                    content="admin, dashboard, categories, ecommerce, management, edit, delete"
                />
                <meta name="author" content="Admin" />
                <meta property="og:title" content="categories | Admin Dashboard" />
                <meta
                    property="og:description"
                    content="View, manage, and control all customer categories from the Admin Dashboard."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://localhost:5173/categories" />
            </Helmet>
            <div className="categories-page">
                <div className="flex items-center justify-between mb-3">
                    <BreadCrumb paths={paths} />
                    <Select
                        title="per categories of page"
                        name="perCategoriesOfPage"
                        id="perCategoriesOfPage"
                        changeSelectFunc={(e) => handleSelectChange(e)}
                        options={[5, 10, 15, 20, 25]}
                        value={categoriesPerPage}
                    />
                </div>
                {/* content */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">No.</th>
                                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                                    <span>Title</span>
                                </th>
                                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                                    <span>Actions</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentCategories && currentCategories.length > 0 && currentCategories.map((category, index) => (
                                <CategoryRow key={`${category} - ${index}`} index={index} category={category} showToast={() => handleShowToast(category)} />

                            ))}
                        </tbody>
                    </table>
                </div>

                {/* pagination buttons */}
                <PaginationButtons
                    totalPages={totalPages}
                    setCurrentPage={setCurrentPage}
                    currentPage={currentPage}
                />
                <AddButton path="add" />
            </div>
        </>
    )
}

export default CategoriesPage