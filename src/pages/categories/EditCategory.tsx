import { useAppDispatch } from '@/RTK/hooks/hook';
import { getProductsByCategory } from '@/RTK/slices/CategoriesSlice';
import BreadCrumb from '@/UI/BreadCrumb';
import Input from '@/UI/form/FormField';
import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom'

const EditCategory = () => {
    const params = useParams();
    const catName = params.category;
    const location = useLocation();
    const paths = location.pathname.split("/");
    const [updatedCategory, setUpdatedCategory] = useState<string>(catName!);
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (catName) {
            dispatch(getProductsByCategory(catName))
        }
    }, [catName])

    return (
        <div className="edit-category">
            {/* header */}
            <div className="mb-3">
                <BreadCrumb paths={paths} />
            </div>
            {/* content */}
            <div>
                <form>
                    {/* <input  /> */}
                    <Input
                        inputId="edit-category"
                        label="Edit category"
                        name="edit-category"
                        placeholder="edit category"
                        type="text"
                        value={updatedCategory}
                        onChangeFunc={(e) => setUpdatedCategory(e.target.value)}
                    />
                    <button type="submit"> Update category</button>
                </form>
            </div>
        </div>
    )
}

export default EditCategory