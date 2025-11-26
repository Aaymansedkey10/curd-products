import type { ICardProps } from "@/types/global";
import { Activity, CreditCard, DollarSign, Users } from "lucide-react";

export const cardData: ICardProps[] = [
    {
        title: "total revenue",
        icon: <DollarSign />,
        total: 45000,
        subtitle: "+20.1% from last month"
    },
    {
        title: "subscription",
        icon: <Users />,
        total: +2350,
        subtitle: "+180.1% from last month"
    },
    {
        title: "sales",
        icon: <CreditCard />,
        total: +12234,
        subtitle: "+19% from last month"
    },
    {
        title: "Active Now",
        icon: <Activity />,
        total: +573,
        subtitle: "+201 since last hour"
    },

]