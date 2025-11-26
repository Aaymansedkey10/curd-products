import type { ICardProps } from "@/types/global";
import { motion } from "framer-motion";



const Card = (cardDataProps: ICardProps) => {
    const { title, icon, total, subtitle } = cardDataProps;
    return (
        <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col gap-6 bg-white shadow-lg py-6 px-4 rounded-md border border-gray-200 w-full will-change-transform cursor-pointer"
        >
            <div className="flex items-center justify-between gap-4">
                <p className="font-bold text-xl line-clamp-1">{title}</p>
                <span className="text-blue-secondary font-bold">{icon}</span>
            </div>
            <div>
                <h3 className="m-0 p-0 text-xl font-bold text-blue-secondary">{total}</h3>
                <p className="m-0 p-0 text-muted-color text-[13px] font-semibold">{subtitle}</p>
            </div>
        </motion.div>
    );
};

export default Card;
