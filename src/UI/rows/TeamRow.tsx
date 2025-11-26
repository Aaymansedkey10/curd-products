import type { IUser } from "@/types/User"
import InfoButton from "../buttons/InfoButton";
import EditButton from "../buttons/EditButton";
import DeleteButton from "../buttons/DeleteButton";

interface ITeamRowProps{
    user: IUser;
    index: number;
    firstIndex: number;
    showToast: () => void;
}
const TeamRow = ({ user, index, showToast , firstIndex }: ITeamRowProps) => {
    const formatAddress = (address?: IUser["address"]) =>
        address
            ? `${address.address}, ${address.city}, ${address.state}, ${address.country}`
            : "N/A";

    // role color by object mapping (Record<Key , value>)
    const roleColors: Record<string, string> = {
        admin: "text-blue-600",
        moderator: "text-green-500",
        user: "text-red-500",
    };
  return (
      <tr
          key={`${user.id}`}
          className="hover:bg-gray-50 cursor-pointer"
      >
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span className="line-clamp-1">
                  {firstIndex + index + 1}
              </span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span className="line-clamp-1 font-rubik">
                  {user.firstName + " " + user.maidenName}
              </span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span className="line-clamp-1">{user.username}</span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span className="inline-block truncate w-[120px]">
                  {user.email}
              </span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span className="line-clamp-1">
                  {formatAddress(user.address)}
              </span>
          </td>
          <td className="px-2 py-1 md:px-4 md:py-2 border-b text-center">
              <span className="inline-block truncate w-[80px]">
                  {user.company?.title}
              </span>
          </td>
          <td
              className={`
                       ${roleColors[user.role!] || ""}
                     font-semibold px-2 py-1 md:px-4 md:py-2 border-b text-center
                     `}
          >
              <span className="inline-block truncate w-[60px]">
                  {user.role}
              </span>
          </td>

          <td className="px-2 py-1 md:px-4 md:py-2 border-b flex items-center gap-2">
              <InfoButton
                  path={`member-details/${user.id}`}
                  title="member"
              />
              <EditButton path={`edit-member/${user.id}`} />
              <DeleteButton
                  onDelete={showToast}
                  title="member"
              />
          </td>
      </tr>

  )
}

export default TeamRow
