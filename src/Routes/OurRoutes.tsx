import { Route, Routes, Navigate } from "react-router";
import Home from "@/pages/home/Home";
import Products from "@/components/Products";
import ProductsTable from "../pages/products/ProductsPage";
import ProductDetails from "../pages/products/ProductDetails";
import Categories from "../components/Categories";
import CategoriesPage from "@/pages/categories/CategoriesPage";
import CategoryDetails from "@/pages/categories/CategoryDetails";
import AddNewProduct from "@/pages/products/AddNewProduct";
import OrdersPage from "@/pages/orders/OrdersPage";
import Orders from "../components/Orders";
import OrderDetails from "@/pages/orders/OrderDetails";
import Account from "@/components/Account";
import AddNewCategory from "@/pages/categories/AddNewCategory";
import AddNewOrder from "@/pages/orders/AddNewOrder";
import EditProduct from "@/pages/products/EditProduct";
import AuthLayout from "../components/AuthLayout";
import Layout from "../components/Layout";
import Login from "@/pages/auth/Login";
import EditOrder from "@/pages/orders/EditOrder";
import Profile from "@/pages/Account/Profile";
import TeamPage from "@/pages/Team/TeamPage";
import Team from "@/components/Team";
import MemberDetails from "@/pages/Team/MemberDetails";
import EditMember from "@/pages/Team/EditMember";

const OurRoutes = () => {
    return (
        <Routes>
            {/* Auth Pages */}
            <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
            </Route>

            {/* Redirect root `/` to login */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Dashboard content */}
            <Route element={<Layout />}>
                <Route path="/home" element={<Home />} />
                <Route path="/products" element={<Products />}>
                    <Route index element={<ProductsTable />} />
                    <Route path="product-details/:id" element={<ProductDetails />} />
                    <Route path="edit-product/:id" element={<EditProduct />} />
                    <Route path="add" element={<AddNewProduct />} />
                </Route>

                <Route path="/categories" element={<Categories />}>
                    <Route index element={<CategoriesPage />} />
                    <Route path="category-details/:category" element={<CategoryDetails />} />
                    <Route path="add" element={<AddNewCategory />} />
                </Route>

                <Route path="/orders" element={<Orders />}>
                    <Route index element={<OrdersPage />} />
                    <Route path="order-details/:id" element={<OrderDetails />} />
                    <Route path="edit-order/:id" element={<EditOrder />} />
                    <Route path="add" element={<AddNewOrder />} />
                </Route>

                <Route path="/team" element={<Team />}>
                    <Route index element={<TeamPage />} />
                    <Route path="member-details/:id" element={<MemberDetails />} />
                    <Route path="edit-member/:id" element={<EditMember />} />
                    <Route path="add" element={<h2>add new member </h2>} />
                </Route>

                <Route path="/account" element={<Account />}>
                    <Route index element={<Profile />} />
                    <Route path="edit" element={<h1>Edit Profile</h1>} />
                </Route>
            </Route>

            {/* fallback for not found page */}
            <Route path="*" element={<p>Not found page</p>} />
        </Routes>
    );
};

export default OurRoutes;
