import { sidebarLinks } from "@/data/sideBarLinks"
import {  X } from "lucide-react"
import { NavLink } from "react-router-dom"
import { motion } from "framer-motion";
import { useAppDispatch } from "@/RTK/hooks/hook";
import { closeSidebar } from "@/RTK/slices/SidebarSlice";
import { LogOutButton } from "@/UI/buttons/LogOutButton";
const MobileSidebar = () => {
    const dispatch = useAppDispatch();

    const handleCloseSidebar = () => {
        dispatch(closeSidebar());
    }
    const sidebarVariants = {
        open: { x: 0 },
        closed: { x: "-100%" },
        exit: { x: "-100%" },
    };
    return (
        <motion.div
            className="fixed top-0 left-0 w-full h-screen z-[100] flex lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30" onClick={() => handleCloseSidebar()} />

            {/* Sidebar Drawer */}
            <motion.div
                initial="closed"
                animate="open"
                exit="exit"
                variants={sidebarVariants}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative flex w-[200px] h-screen flex-col justify-between border-r border-gray-100 bg-white"
            >
                <aside className="py-6 flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 pb-3 border-b border-blue-secondary">
                        <span className="text-[16px] font-bold text-blue-secondary">Dashboard</span>
                        <button
                            title="close button"
                            className="cursor-pointer bg-blue-secondary p-1 rounded-full text-white"
                            onClick={()=> handleCloseSidebar()}
                        >
                            <X size={16} />
                        </button>
                    </div>

                    {/* Links */}
                    <ul className=" space-y-2 pl-2 flex flex-col flex-1 h-screen items-start justify-center ">
                        {sidebarLinks.map((link) => (
                            <li key={link.path}>
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 rounded-md px-4 py-2 text-sm font-medium border-l-4 border-transparent w-[180px] ${isActive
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
            </motion.div>
        </motion.div>
    )
}

export default MobileSidebar