import { useAppDispatch, useAppSelector } from "@/RTK/hooks/hook";
import { loginAuth } from "@/RTK/slices/AuthSlice";
import SubmitButton from "@/UI/buttons/SubmitButton";
import Input from "@/UI/form/FormField";
import { useCallback, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Check } from "lucide-react";
import loginImage from "@/assets/login.png";
import { motion } from "framer-motion";
const Login = () => {
  const [userLoginData, setUserLoginData] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const handleChangeInput = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserLoginData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmitLogin = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const { username, password } = userLoginData;

      if (!username || !password) {
        toast.error("Please fill in both username and password.");
        return;
      }

      try {
        await dispatch(loginAuth(userLoginData)).unwrap();
        toast.success("Welcome back!", { icon: <Check color="#4f46e5" /> });
        setTimeout(() => navigate("/home"), 800);
      } catch (err: any) {
        return err
      }
    },
    [dispatch, navigate, userLoginData]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 md:grid-cols-2 items-center min-h-screen p-4 gap-6"
    >
      <div className="login-image hidden md:block">
        <img
          src={loginImage}
          alt="login illustration"
          className="object-contain w-full max-w-[400px] mx-auto"
        />
      </div>
      <div className="bg-white p-8 shadow-md rounded-md h-fit max-w-[400px] login-form-container">
        <h1 className="text-xl font-bold text-center mb-10 text-blue-secondary">
          Login
        </h1>
        <form onSubmit={handleSubmitLogin} className="space-y-4 login-form">
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Input
            inputId="user-username-id"
            label="User name"
            name="username"
            placeholder="Enter your username"
            type="text"
            value={userLoginData.username}
            onChangeFunc={handleChangeInput}
          />

          <Input
            inputId="user-password-id"
            label="Password"
            name="password"
            placeholder="Enter your password"
            type="password"
            value={userLoginData.password}
            onChangeFunc={handleChangeInput}
          />
          <SubmitButton isLoading={isLoading} />
        </form>
      </div>
    </motion.div>
  );
};

export default Login;
