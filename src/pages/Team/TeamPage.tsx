import { useAppDispatch, useAppSelector } from "@/RTK/hooks/hook";
import { deleteMember, getAllUsers } from "@/RTK/slices/TeamSlice";
import type { IUser } from "@/types/User";
import BreadCrumb from "@/UI/BreadCrumb";
import PaginationButtons from "@/UI/buttons/PaginationButtons";
import TeamRow from "@/UI/rows/TeamRow";
import Select from "@/UI/form/Select";
import TableSkeleton from "@/UI/skeletons/TableSkeleton";
import { useEffect, useState, type ChangeEvent } from "react";
import toast from "react-hot-toast";
import { useLocation } from "react-router-dom";

const TeamPage = () => {
  const location = useLocation();
  const paths = location.pathname.split("/");
  const { users, isLoading, error } = useAppSelector((state) => state.team);
  const dispatch = useAppDispatch();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [membersPerPage, setMembersPerPage] = useState<number>(5);
  const lastIndex = currentPage * membersPerPage;
  const firstIndex = lastIndex - membersPerPage;
  const currentMemberPerPage = users.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(users.length / membersPerPage);

  useEffect(() => {
    if (users.length === 0) {
      dispatch(getAllUsers());
    }
  }, [dispatch, users.length]);

  const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setMembersPerPage(Number(e.target.value));
  };

  //The function for deleting the Member
  const handleDeleteMember = (id: number, username: string, tId: string) => {
    dispatch(deleteMember(id));
    toast.success(`${username} is deleted successfully!`);
    toast.dismiss(tId);
  };
  const handleCloseToast = (tId: string) => {
    toast.dismiss(tId);
  };

  const handleShowToast = (id: number, username: string) => {
    toast((t) => (
      <div className="w-full">
        <p className="text-[17px]">
          Are You sure to delete user
          <span className="font-bold text-red-600 ml-1 inline-block">
            {username}
          </span>{" "}
          ?
        </p>
        <div className="flex items-center justify-between mt-6">
          <button
            className="bg-blue-secondary py-1 px-6 text-white rounded cursor-pointer"
            onClick={() => handleDeleteMember(id, username, t.id)}
          >
            Yes
          </button>
          <button
            className="bg-red-600 py-1 px-6 text-white rounded cursor-pointer"
            onClick={() => handleCloseToast(t.id)}
          >
            Cancel
          </button>
        </div>
      </div>
    ));
  };

  if (isLoading) return <TableSkeleton cols={10} rows={10} />;
  if (error) return <p className="text-rose-600 text-center">{error}</p>;
  return (
    <div className="team-page">
      {/* header */}
      <div className="flex items-center justify-between mb-2 team-page-header">
        <BreadCrumb paths={paths} />
        <Select
          id="select-team-page"
          name="select-team-page"
          title="select-team-page"
          value={membersPerPage}
          changeSelectFunc={(e) => handleSelectChange(e)}
          options={[5, 10, 15]}
        />
      </div>
      {/* Our team table  */}
      <div className="flex-1 overflow-x-auto w-full">
        {users?.length > 0 && (
          <table className="w-full border-collapse">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                  No.
                </th>
                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                  <span className="line-clamp-1">Name</span>
                </th>
                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                  <span className="line-clamp-1">User name</span>
                </th>
                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                  <span className="line-clamp-1">Email</span>
                </th>
                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                  <span className="line-clamp-1">Address</span>
                </th>
                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                  <span className="line-clamp-1">Job title</span>
                </th>
                <th>
                  <span className="line-clamp-1">Role</span>
                </th>
                <th className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
                  <span className="line-clamp-1">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {currentMemberPerPage.map((user: IUser, index: number) => (
                <TeamRow key={user.id} firstIndex={firstIndex} index={index} user={user} showToast={() => handleShowToast(user.id, user.username)} />
              ))}
            </tbody>
          </table>
        )}
      </div>
      {/* pagination buttons */}
      <PaginationButtons
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />
    </div>
  );
};

export default TeamPage;
