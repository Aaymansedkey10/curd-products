import { LogOut } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const LogOutButton = () => {
    const navigate = useNavigate();
    const handleLogOut = ()=>{
       toast(
         (t) => (
           <div className="p-3 text-center">
             <p className="text-[16px] font-medium mb-3">
               Are you sure you want to log out?
             </p>
             <div className="flex justify-center gap-3">
               <button
                 className="bg-blue-secondary py-1 px-5 text-white rounded-md cursor-pointer"
                 onClick={() => {
                   toast.dismiss(t.id);
                   navigate("/login");
                 }}
               >
                 Yes
               </button>
               <button
                 className="bg-gray-400 py-1 px-5 text-white rounded-md cursor-pointer"
                 onClick={() => toast.dismiss(t.id)}
               >
                 Cancel
               </button>
             </div>
           </div>
         ),
         { duration: Infinity }
       );

    }
  return (
    <>
      <button
        className="flex items-center gap-3 rounded-lg px-4 py-2 text-sm font-semibold text-white bg-red-500 w-full"
        onClick={()=> handleLogOut()}
      >
        <LogOut size={18} />
        Sign out
      </button>
    </>
  );
};
