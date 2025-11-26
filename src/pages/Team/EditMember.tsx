import { useAppDispatch, useAppSelector } from '@/RTK/hooks/hook';
import { getSingleUser, updateMember } from '@/RTK/slices/TeamSlice';
import BreadCrumb from '@/UI/BreadCrumb';
import Input from '@/UI/form/FormField';
import Select from '@/UI/form/Select';
import SubmitButton from '@/UI/buttons/SubmitButton';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import type { IEditableUser } from '@/types/User';

const EditMember = () => {
    const param = useParams();
    const memberId = Number(param?.id);
    const location = useLocation();
    const navigate = useNavigate();
    const paths = location.pathname.split('/');
    const { isLoading, error, singleUser } = useAppSelector((state) => state.team);
    const dispatch = useAppDispatch();

    const [updatedUser, setUpdatedUser] = useState<Partial<IEditableUser>>({});

    useEffect(() => {
        if (memberId) {
            dispatch(getSingleUser(memberId));
        }
    }, [memberId]);

    useEffect(() => {
        if (singleUser) {
            setUpdatedUser({
                id: singleUser.id,
                firstName: singleUser.firstName,
                lastName: singleUser.lastName,
                maidenName: singleUser.maidenName || "",
                email: singleUser.email,
                phone: singleUser.phone,
                username: singleUser.username,
                password: singleUser.password,
                role: singleUser.role,
                company: {
                    department: singleUser.company?.department,
                    title: singleUser.company?.title,
                },
            });
        }
    }, [singleUser, memberId]);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setUpdatedUser((prev : any ) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCompanyChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setUpdatedUser((prev : any) => ({
            ...prev,
            company: {
                ...prev.company,
                [name]: value,
            },
        }));
    };

    const handleSubmitUpdateUser = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!updatedUser.id) return;

        dispatch(updateMember({ id: updatedUser.id, updatedUser }))
            .unwrap()
            .then(() => {
                navigate('/team');
            });
    };

    if (error) return <p className="text-red-600 text-center">{error}</p>;

    return (
        <div className="edit-member">
            <div className="edit-member-header">
                <BreadCrumb paths={paths} />
            </div>
            <div className="bg-white shadow-md p-3 my-3 rounded-md">
                <form className="space-y-2" onSubmit={handleSubmitUpdateUser}>
                    <Input
                        inputId="member-fist-name"
                        label="First name"
                        name="firstName"
                        placeholder="First name"
                        type="text"
                        value={updatedUser.firstName || ''}
                        onChangeFunc={handleChange}
                    />
                    <Input
                        inputId="member-maiden-name"
                        label="Maiden name"
                        name="maidenName"
                        placeholder="Maiden name"
                        type="text"
                        value={updatedUser.maidenName || ''}
                        onChangeFunc={handleChange}
                    />
                    <Input
                        inputId="member-last-name"
                        label="Last name"
                        name="lastName"
                        placeholder="Last name"
                        type="text"
                        value={updatedUser.lastName || ''}
                        onChangeFunc={handleChange}
                    />
                    <Input
                        inputId="member-email"
                        label="Email"
                        name="email"
                        placeholder="member email"
                        type="email"
                        value={updatedUser.email || ''}
                        onChangeFunc={handleChange}
                    />
                    <Input
                        inputId="member-phone"
                        label="Phone"
                        name="phone"
                        placeholder="member phone"
                        type="text"
                        value={updatedUser.phone || ''}
                        onChangeFunc={handleChange}
                    />
                    <Input
                        inputId="member-user-name"
                        label="User name"
                        name="username"
                        placeholder="member user name"
                        type="text"
                        value={updatedUser.username || ''}
                        onChangeFunc={handleChange}
                    />
                    <Input
                        inputId="member-password"
                        label="User password"
                        name="password"
                        placeholder="member password"
                        type="password"
                        value={updatedUser.password || ''}
                        onChangeFunc={handleChange}
                    />
                    <Select
                        id="member-role"
                        name="role"
                        options={['admin', 'moderator', 'user']}
                        title="member-role"
                        value={updatedUser.role || ''}
                        changeSelectFunc={handleChange}
                    />
                    <Input
                        inputId="member-title"
                        label="Title"
                        name="title"
                        placeholder="Title"
                        type="text"
                        value={updatedUser.company?.title || ''}
                        onChangeFunc={handleCompanyChange}
                    />
                    <Input
                        inputId="member-department"
                        label="Department"
                        name="department"
                        placeholder="Department"
                        type="text"
                        value={updatedUser.company?.department || ''}
                        onChangeFunc={handleCompanyChange}
                    />
                    <SubmitButton isLoading={isLoading} />
                </form>
            </div>
        </div>
    );
};

export default EditMember;
