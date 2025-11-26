import { useAppDispatch } from '@/RTK/hooks/hook';
import { addNewLocalCategory } from '@/RTK/slices/CategoriesSlice';
import SubmitButton from '@/UI/buttons/SubmitButton';
import FormField from '@/UI/form/FormField';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { useState } from 'react';
interface categoryName {
    name: string;
}
const AddNewCategory = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit, reset, formState: { errors } } = useForm<categoryName>();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const handleAddCategory = async (data: any) => {
        const newCategory = data.name
        try {
            setIsLoading(true);
            await dispatch(addNewLocalCategory(newCategory));
            toast.success("Category added successfully");
            navigate("/categories");
        } catch {
            toast.error("Failed to add category");
        } finally {
            setIsLoading(false);
            reset();
        }
    }

    return (
        <div className="add-new-category">
            <Toaster />
            <form onSubmit={handleSubmit(handleAddCategory)}>
                <FormField
                    label="category name"
                    {...register("name", {
                        required: "category name is required",
                        minLength: {
                            value: 5,
                            message: "category name must be greater than 5 character"
                        },
                        pattern: {
                            value: /^[A-Za-z0-9\s]+$/, message: "title can only contain letters, numbers and spaces."
                        }
                    })}
                    type='text'
                    inputId="category-name"
                    placeholder="category name"
                    requiredField
                />
                {errors.name && <p className="text-red-500 m-0 p-0">{errors.name.message as string}</p>}

                <SubmitButton isLoading={isLoading} />
            </form>
        </div>
    )
}

export default AddNewCategory
