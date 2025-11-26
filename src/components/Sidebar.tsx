import { NavLink } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { sidebarLinks } from "@/data/sideBarLinks";
import MobileSidebar from "./MobileSidebar";
import { useAppSelector } from "@/RTK/hooks/hook";
import { LogOutButton } from "@/UI/buttons/LogOutButton";
import dashboardLogo from "@/assets/dashboard-logo.png";

const Sidebar = () => {
    const isOpen = useAppSelector(state => state.sidebar);
    return (
        <>
            {/* sidebar in large screen */}
            <aside className="hidden lg:flex md:w-64 md:flex-col md:justify-between md:h-screen md:border-r md:border-gray-200 md:bg-white">
                <aside className="flex flex-col h-screen">
                    <div className="px-6 py-[22px] mb-8 flex items-center gap-2 text-xl bg-[#4f46e547] font-bold">
                        <img src={dashboardLogo} className="w-[25px] object-contain" alt="logo" />
                        <h1 className=" text-blue-secondary font-bold">Dashboard</h1>
                    </div>
                    {/* Links */}
                    <ul className="mt-6 space-y-2 px-4 flex flex-col flex-1 h-screen items-start justify-center ">
                        {sidebarLinks.map((link) => (
                            <li key={link.path}>
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 rounded-md px-4 py-2 text-sm font-medium border-l-4 border-transparent w-[150px] ${isActive
                                            ? "active-link"
                                            : "normal-link"
                                        }`
                                    }
                                >
                                    {link.icon}
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* Sign out */}
                    <div className="px-4 mb-4">
                        <LogOutButton />
                    </div>
                </aside>
            </aside>

            {/* sidebar in small screen */}
            <AnimatePresence>
                {isOpen.isOpen && (
                    <MobileSidebar />
                )}
            </AnimatePresence>
        </>
    );
};

export default Sidebar;
