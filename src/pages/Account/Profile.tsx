import { useAppSelector } from "@/RTK/hooks/hook"
import type { IUser } from "@/types/User";
import Avatar from "@/UI/Avatar"
import Card from "@/UI/cards/Card";
import { Boxes, Mail, Package, ShoppingCart, Users } from "lucide-react"
import { useCallback } from "react";

const Profile = () => {
    const { singleUser } = useAppSelector(state => state.team);
    const formatAddress = useCallback((address: IUser["address"]) =>
        address ? `${address.address}, ${address.city}, ${address.state}, ${address.country}` : "N/A",
        []
    );

    return (
        <div className="profile space-y-2">
            {/* user profile header */}
            <div className="user-profile-header flex items-center gap-2 md:gap-7 bg-white p-3 rounded-md">
                <Avatar
                    url={singleUser?.image!}
                    width="20"
                    height="20"
                />
                <div className="user-info space-y-1">
                    <h2 className="font-bold text-xl">{singleUser?.firstName + " " + singleUser?.lastName}</h2>
                    <h2 className="text-muted-color text-[14px]">{singleUser?.role}</h2>
                    <div className="flex items-center gap-2">
                        <Mail size={16} color="#ccc" />
                        <p className="p-0 m-0">{singleUser?.email}</p>
                    </div>
                </div>
            </div>
            {/* user profile body */}
            <div className="user-profile-body space-y-3 bg-white px-3 py-4 rounded-md">
                <div className="text-xl">
                    <span className="font-bold mr-2">Title:</span> {singleUser?.company?.title}
                </div>
                <div className="text-xl">
                    <span className="font-bold mr-2">Department:</span>
                    {singleUser?.company?.department}
                </div>
                <div className="text-xl">
                    <span className="font-bold mr-2">Phone Number:</span>
                    <span>
                        {singleUser?.phone}
                    </span>
                </div>
                <div className="text-xl">
                    <span className="font-bold mr-2">Address:</span>
                    {formatAddress(singleUser?.address)}
                </div>
            </div>
            {/* user profile footer */}
            <div className="user-profile-footer bg-white p-3 rounded-md">
                <h2 className="text-xl font-bold">Statistics</h2>
                <div className="w-20 h-1 rounded-md mb-3 bg-blue-secondary mt-0"></div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <Card title="Products" icon={<Package />} subtitle="Product" total={300} />
                    <Card title="Orders" icon={<ShoppingCart />} subtitle="Order" total={100} />
                    <Card title="Categories" icon={<Boxes />} subtitle="Category" total={10} />
                    <Card title="Team" icon={<Users />} subtitle="Team" total={100} />
                </div>
            </div>

        </div>
    )
}

export default Profile