import { useForm } from "react-hook-form";
import crown from "../assets/crown.png";
import logo from "../assets/nspu.png";
import bg from "../assets/o.jpg";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schema/AuthSchema.ts";
import { useAuth } from "../hooks/useAuth.tsx";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type LoginFormInputs = {
  username: string;
  password: string;
};

export default function Login() {
  const { user, profile, loading } = useAuth();
  const [loginError, setLoginError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
  });

  const { signIn } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormInputs ) => {

    setLoginError(null);
    try {
      await signIn(data.username, data.password);
    } catch (error: any) {
      setLoginError(error.message || "Failed to login");
    }
  };

  useEffect(() => {
    if (!loading && user && profile) {
      navigate("/", { replace: true });
    }
  }, [loading, user, profile, navigate]);

  return (
    <div
      style={{ backgroundImage: `url(${bg})` }}
      className="flex h-screen w-full items-center justify-center bg-white p-4 font-sans bg-cover bg-center"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ backgroundImage: `url(${bg})` }}
        className="flex flex-col items-center justify-center w-full max-w-sm rounded-4xl p-6 md:p-8 bg-white/30 backdrop-blur-md shadow-2xl"
      >
        <div className="flex items-center justify-center mb-10 w-full">
          <span className="text-5xl font-extrabold text-gray-500 select-none">
            NSPU
          </span>
        </div>

        <div className="flex items-center justify-center w-52 h-52 rounded-full mb-12 shadow-xl backdrop-blur-sm">
          <div className="w-3/5 h-3/5 flex items-center justify-center ">
            <img src={crown} alt="crown" className="object-contain" />
          </div>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold bg-linear-to-br from-blue-950 to-blue-200 bg-clip-text text-transparent mb-2">
            Voting System
          </h1>
          <p className="text-base text-gray-600 px-4">{/* Optional message */}</p>
        </div>

        <input
          type="text"
          placeholder="Enter Username"
          className={`w-full p-4 mb-1 bg-white rounded-full text-lg font-semibold text-blue-800 shadow-md transition duration-300 ease-in-out hover:bg-purple-50 focus:outline-none focus:ring-4 focus:ring-blue-300 ${
            errors.username ? "border border-blue-500" : ""
          }`}
          {...register("username")}
          disabled={isSubmitting}
        />
        {errors.username && (
          <p className="mb-4 text-sm text-blue-900">{errors.username.message}</p>
        )}

        <input
          type="password"
          placeholder="Password"
          className={`w-full p-4 mb-4 bg-white rounded-full text-lg font-semibold text-blue-800 shadow-md transition duration-300 ease-in-out hover:bg-purple-50 focus:outline-none focus:ring-4 focus:ring-blue-300 ${
            errors.password ? "border border-blue-600" : ""
          }`}
          {...register("password")}
          disabled={isSubmitting}
        />
        {errors.password && (
          <p className="mb-6 text-sm text-blue-900">{errors.password.message}</p>
        )}

        {loginError && <p className="text-blue-900 mb-4">{loginError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex flex-row items-center justify-between w-2/3 p-4 mb-4 gap-2 bg-white rounded-full text-lg font-semibold text-blue-800 shadow-md transition duration-300 ease-in-out hover:bg-purple-50 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          
          <span>Login</span>
            <img src={logo}  alt="logo" className="w-6" />
          <span className=" text-2xl">→</span>
        </button>
      </form>
    </div>
  );
}
