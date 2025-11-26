import { useAppDispatch, useAppSelector } from "@/RTK/hooks/hook";
import { getSingleOrder, updateOrder } from "@/RTK/slices/OrdersSlice";
import type { IOrder } from "@/types/Order";
import BackButton from "@/UI/buttons/BackButton";
import BreadCrumb from "@/UI/BreadCrumb";
import Input from "@/UI/form/FormField";
import Select from "@/UI/form/Select";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import SubmitButton from "@/UI/buttons/SubmitButton";

const EditOrder = () => {
    const params = useParams();
    const orderId = Number(params?.id);
    const location = useLocation();
    const paths = location.pathname.split("/");
    const navigate = useNavigate();
    const { singleOrder } = useAppSelector(state => state.orders);
    const dispatch = useAppDispatch();

    const [updatedOrder, setUpdatedOrder] = useState<IOrder>({
        id: 0,
        userId: 0,
        createdAt: "",
        userName: "",
        address: "",
        email: "",
        status: "",
        products: [],
        total: 0,
        updatedAt: "",
    });

    useEffect(() => {
        if (orderId) {
            dispatch(getSingleOrder(orderId));
        }
    }, [orderId, dispatch]);

    useEffect(() => {
        if (singleOrder) {
            setUpdatedOrder({
                id: singleOrder.id,
                userId: singleOrder.userId,
                createdAt: singleOrder.createdAt,
                userName: singleOrder.userName,
                address: singleOrder.address,
                email: singleOrder.email,
                products: singleOrder.products,
                status: singleOrder.status,
                total: singleOrder.total,
                updatedAt: singleOrder.updatedAt,
            });
        }
    }, [singleOrder]);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setUpdatedOrder(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch(updateOrder(updatedOrder));
        navigate(-1);
    };

    return (
        <div className="edit-order">
            <div>
                <BreadCrumb paths={paths} />
            </div>

            <h2 className="text-xl font-semibold my-3">Edit Order #{orderId}</h2>

            <form onSubmit={handleSubmit} className="space-y-3">
                <Input
                    type="text"
                    inputId="userName"
                    label="Customer Name"
                    name="userName"
                    placeholder="Enter customer name"
                    value={updatedOrder.userName}
                    onChangeFunc={handleChange}
                />
                <Input
                    type="email"
                    inputId="email"
                    label="Email"
                    name="email"
                    placeholder="Enter email"
                    value={updatedOrder.email}
                    onChangeFunc={handleChange}
                />
                <Input
                    type="text"
                    inputId="address"
                    label="Address"
                    name="address"
                    placeholder="Enter address"
                    value={updatedOrder.address}
                    onChangeFunc={handleChange}
                />
                <Select
                    changeSelectFunc={(e) => handleChange(e)}
                    id="select-status"
                    name="status"
                    title="select-status"
                    value={updatedOrder.status}
                    options={["pending", "shipped", "delivered", "cancelled"]}
                />
                <SubmitButton isLoading={false} />
            </form>

            <div className="text-end mt-4">
                <BackButton />
            </div>
        </div>
    );
};

export default EditOrder;
