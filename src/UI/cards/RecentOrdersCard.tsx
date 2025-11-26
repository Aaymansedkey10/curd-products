import type { IOrder } from "@/types/Order";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const RecentOrdersCard = (recentOrdersCardData: IOrder) => {
    const { id , userName, email, total } = recentOrdersCardData;
    const [firstName, secondName] = userName.split(" ");
    const firstLetter = firstName.slice(0, 1);
    const secondLetter = secondName.slice(0, 1);
    const navigate = useNavigate()
    if(total > 2000)return (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center justify-between shadow p-2 rounded cursor-pointer"
            onClick={() => navigate(`/orders/order-details/${id}`)}
            title="order details"
        >
            <div className="flex items-center gap-5">
                <div className="bg-muted-color size-12 w-[50px] h-[50px] py-3 text-center font-bold text-white rounded-full">
                    {firstLetter + " " + secondLetter}
                </div>
                <div className="">
                    <h5 className="text-[15px] font-semibold">{userName} </h5>
                    <p className="text-muted-color text-[14px]">{email}</p>
                </div>
            </div>
            <div>
                <h4 className="md:text-l font-bold">$ {total}</h4>
            </div>
        </motion.div>
    )
}

export default RecentOrdersCard