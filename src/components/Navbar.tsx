import { useAppDispatch, useAppSelector } from "@/RTK/hooks/hook";
import { openSidebar } from "@/RTK/slices/SidebarSlice";
import { getSingleUser } from "@/RTK/slices/TeamSlice";
import Avatar from "@/UI/Avatar";
import { useScroll } from "framer-motion"
import { Menu } from "lucide-react"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const { scrollY } = useScroll();
    const [blur, setBlur] = useState(false);
    const dispatch = useAppDispatch();
    const { singleUser } = useAppSelector(state => state.team);
    const navigate = useNavigate()

    const getUserFromLocalStorage = () => {
        try {
            const user = localStorage.getItem("user");
            return user ? JSON.parse(user) : null;
        } catch (err) {
            console.error("Failed to parse user from storage", err);
            return null;
        }
    };
    
    // get user info 
    useEffect(() => {
        const localUser = getUserFromLocalStorage();
        if (localUser?.id) {
            dispatch(getSingleUser(localUser.id));
        }
    }, [dispatch]);

    // change bg color of navbar when scroll 
    useEffect(() => {
        const unsubscribe = scrollY.on("change", (latest) => {
            setBlur(latest > 40);
        });
        return () => unsubscribe();
    }, [scrollY]);

    // open side bar 
    const handelOpenSidebar = () => {
        dispatch(openSidebar());
    }

    return (
        <nav
            className="sticky -top-0.5  md:top-0 z-10 shadow-lg">
            <div
                className={`px-3 py-3 md:py-1 flex items-center justify-between backdrop-blur-md border-b border-white/20 transition-colors ${blur ? " bg-white/30 backdrop-blur-md border-b border-white/20" : "bg-transparent"}`}>
                <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-blue-secondary">Dashboard</span>
                </div>

                <div className="flex items-center gap-6 px-4">
                    <div className="hidden md:block" onClick={() => navigate("/account")}>
                        <Avatar
                            url={singleUser?.image!}
                            width="16"
                            height="16"
                        />
                    </div>
                    {

                        <button className="block lg:hidden text-blue-secondary cursor-pointer"
                            title="menu" onClick={handelOpenSidebar}>
                            <Menu size={28} />
                        </button>

                    }
                </div>
            </div>
        </nav>
    )
}

export default Navbar