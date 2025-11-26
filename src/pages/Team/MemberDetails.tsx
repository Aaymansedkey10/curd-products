import { useAppDispatch, useAppSelector } from '@/RTK/hooks/hook';
import { getSingleUser } from '@/RTK/slices/TeamSlice';
import BreadCrumb from '@/UI/BreadCrumb';
import { DetailsSkeleton } from '@/UI/skeletons/DetailsSkeleton';
import { useEffect } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { motion } from "framer-motion";
import BackButton from '@/UI/buttons/BackButton';
import type { IUser } from '@/types/User';
const MemberDetails = () => {
    const param = useParams();
    const memberId = Number(param?.id);
    const location = useLocation();
    const paths = location.pathname.split("/");
    const { isLoading, error, singleUser } = useAppSelector(state => state.team);
    const dispatch = useAppDispatch();
    useEffect(() => {
        if (memberId) {
            dispatch(getSingleUser(memberId))
        }
    }, [memberId])

    const formatAddress = (address: IUser["address"]) => address ? `${address.address}, ${address.city}, ${address.state}, ${address.country}` : "N/A";
    if (isLoading) return <DetailsSkeleton />
    if (error) return <p className="text-red-600 text-center">{error}</p>
    return (
        <div className="member-details">
            <div>
                <BreadCrumb paths={paths} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-5">
                <h3 className="block md:hidden text-xl font-bold text-center mb-3">
                    Details for
                    <span className="text-blue-secondary"> {singleUser?.firstName + " " + singleUser?.maidenName}</span>
                </h3>

                {/* singleUser image */}
                <div className="single-user-image">
                    <motion.img
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.04 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        src={singleUser?.image}
                        alt={singleUser?.username}
                        className="w-96 mx-auto object-cover bg-transparent cursor-pointer"
                    />
                </div>
                {/* single-user details */}
                <div className="singleUser-details">
                    <h3 className="md:block hidden text-xl font-bold text-center mb-3">
                        Details for
                        <span className="text-blue-secondary"> {singleUser?.firstName + " " + singleUser?.maidenName} </span>
                    </h3>

                    <div className="flex flex-col items-start gap-3">
                        <div className="text-xl">
                            <span className="font-bold mr-2">name:</span> {singleUser?.firstName + " " + singleUser?.maidenName + " " + singleUser?.lastName}
                        </div>
                        <div className="text-xl flex items-center gap-2 flex-wrap">
                            <span className="inline-block font-bold m-0 p-0 ">User name:</span>
                            {singleUser?.username}
                        </div>
                        <div className="text-xl flex items-center gap-2 flex-wrap">
                            <span className="inline-block font-bold m-0 p-0 ">Role:</span>
                            {singleUser?.role}
                        </div>
                        <div className="text-xl">
                            <span className="font-bold mr-2">Title:</span> {singleUser?.company?.title}
                        </div>
                        <div className="text-xl">
                            <span className="font-bold mr-2">Department:</span>
                            {singleUser?.company?.department}
                        </div>
                        <div className="text-xl">
                            <span className="font-bold mr-2">email:</span>
                            <span>
                                {singleUser?.email}
                            </span>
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
                        <div className="text-xl">
                            <span className="font-bold mr-2">Gender:</span>
                            {singleUser?.gender}
                        </div>
                    </div>

                    <div className="text-end mt-4">
                        <BackButton />
                    </div>
                </div>
            </div>

        </div>
    )
}

export default MemberDetails
