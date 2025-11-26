import { useAppDispatch, useAppSelector } from "@/RTK/hooks/hook";
import { addNewOrder } from "@/RTK/slices/OrdersSlice";
import BreadCrumb from "@/UI/BreadCrumb";
import CardAddOrder from "@/UI/cards/CardAddOrder";
import Input from "@/UI/form/FormField";
import ProductInOrderCard from "@/UI/cards/ProductInOrderCard";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { IOrder, IOrderProduct } from "@/types/Order";
import type { IProduct } from "@/types/Products";

const AddNewOrder = () => {
    const location = useLocation();
    const paths = location.pathname.split("/");
    const { products, localProducts } = useAppSelector((state) => state.products);
    const mergedProducts = [...products, ...localProducts];
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    // quantities
    const [quantities, setQuantities] = useState<{ [key: number]: number }>({});
    // order
    const [newOrder, setNewOrder] = useState<IOrder>({
        id: Date.now(),
        userId: 0,
        userName: "",
        email: "",
        address: "",
        createdAt: "",
        updatedAt: "",
        products: [],
        status: "pending",
        total: 0,
    });
    // search 
    const [query, setQuery] = useState<string>("");
    const [searchedProducts, setSearchedProducts] = useState<IProduct[]>(mergedProducts);

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);
        setSearchedProducts(
            value.trim().length > 0
                ? mergedProducts.filter((pro) =>
                    pro.title?.toLowerCase().includes(value.toLowerCase())
                )
                : mergedProducts
        );
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNewOrder((prev:any) => ({
            ...prev,
            [name]: value,
        }));
    };

    const calculateTotal = (products: IOrderProduct[]) =>
        products.reduce((sum, p) => sum + p.price * p.quantity, 0);

    const handleAddProduct = (product: IOrderProduct) => {
        setNewOrder((prev:any) => {
            const exists = prev.products.find((p:any) => p.productId === product.productId);
            let updatedProducts;
            if (exists) {
                updatedProducts = prev.products.map((p:any) =>
                    p.productId === product.productId
                        ? { ...p, quantity: p.quantity + product.quantity }
                        : p
                );
            } else {
                updatedProducts = [...prev.products, product];
            }
            return {
                ...prev,
                products: updatedProducts,
                total: calculateTotal(updatedProducts),
            };
        });
        setQuantities((prev) => ({ ...prev, [product.productId]: 1 }));
    };

    const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const orderToSubmit = {
            ...newOrder,
            id: Date.now(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        dispatch(addNewOrder(orderToSubmit));
        navigate("/orders");

        setNewOrder({
            id: Date.now(),
            userId: 0,
            userName: "",
            email: "",
            address: "",
            createdAt: "",
            updatedAt: "",
            products: [],
            status: "pending",
            total: 0,
        });
        setQuantities({});
    };

    const handleDeleteOrder = (id: number) => {
        setNewOrder((prev:any) => {
            const updatedProducts = prev.products.filter((pro:any) => pro.productId !== id);
            return {
                ...prev,
                products: updatedProducts,
                total: updatedProducts.reduce(
                    (sum:any , p:any ) => sum + p.price * p.quantity,
                    0
                ),
            };
        });
    };


    return (
        <div className="add-new-product">
            <div>
                <BreadCrumb paths={paths} />
            </div>
            <div>
                <form onSubmit={handleFormSubmit} className="space-y-3.5">
                    <Input
                        inputId="user-name"
                        name="userName"
                        label="user name"
                        placeholder="user name..."
                        type="text"
                        onChangeFunc={handleChange}
                        value={newOrder.userName}
                    />

                    <Input
                        inputId="user-email"
                        name="email"
                        label="user email"
                        placeholder="user email..."
                        type="text"
                        onChangeFunc={handleChange}
                        value={newOrder.email}
                    />

                    <Input
                        inputId="user-address"
                        name="address"
                        label="user address"
                        placeholder="user address..."
                        type="text"
                        onChangeFunc={handleChange}
                        value={newOrder.address}
                    />

                    <div>
                        <label className="block font-semibold mb-1">Select Product</label>
                        <input
                            className="bg-white w-full mb-2 border border-blue-secondary px-3 py-1 rounded-md shadow-md"
                            placeholder="search ..."
                            onChange={handleSearch}
                            value={query}
                        />
                        <div className="grid grid-col-1 md:grid-cols-2 gap-3 h-[300px] overflow-y-scroll">
                            {searchedProducts.map((product) => (
                                <CardAddOrder
                                    key={product.id}
                                    onAdd={() => handleAddProduct({
                                        productId: product.id!,
                                        title: product.title!,
                                        category: product.category!,
                                        brand: product.brand!,
                                        price: product.price!,
                                        quantity: quantities[product.id!] || 1,
                                    })}
                                    product={product}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="form-submit-button text-center">
                        <button
                            type="submit"
                            className="bg-blue-secondary text-white font-bold py-1 px-4 rounded cursor-pointer hover:bg-blue-primary transition-all duration-300"
                        >
                            Add Order
                        </button>
                    </div>
                </form>
                {newOrder.products.length > 0 && (
                    <div className="bg-white shadow-md p-2 rounded-md">
                        <h3 className="font-bold mb-2">Products in Order:</h3>
                        {newOrder.products.map((product : IOrderProduct) => (
                            <ProductInOrderCard key={product.productId} product={product} deleteOrder={() => handleDeleteOrder(product.productId)} />
                        ))
                        }
                        <p className="font-semibold mt-2">Total: ${newOrder.total}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AddNewOrder;
