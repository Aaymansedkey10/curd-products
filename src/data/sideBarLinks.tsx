import {
    Home,
    ShoppingCart,
    Package,
    Boxes,
    Users,
    User,
} from "lucide-react";

export const sidebarLinks = [
    { name: "Home", path: "/home", icon: <Home size={18} /> },
    { name: "Products", path: "/products", icon: <Package size={18} /> },
    { name: "Categories", path: "/categories", icon: <Boxes size={18} /> },
    { name: "Orders", path: "/orders", icon: <ShoppingCart size={18} /> },
    { name: "Team", path: "/team", icon: <Users size={18} /> },
    { name: "Account", path: "/account", icon: <User size={18} /> },
];