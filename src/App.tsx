import { Toaster } from "react-hot-toast";
import OurRoutes from "./Routes/OurRoutes";
import { useEffect } from "react";
import { getStoredUser } from "./utils/user";
import { useAppDispatch } from "./RTK/hooks/hook";
import { getSingleUser } from "./RTK/slices/TeamSlice";

const App = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const user = getStoredUser();
    if (user?.id) dispatch(getSingleUser(user.id));
  }, []);

  return (
    <div className="app">
      <Toaster position="top-center" toastOptions={{
        style: {
          maxWidth:"90%"
        }
      }} />
      <OurRoutes />
    </div>
  );
};

export default App;
