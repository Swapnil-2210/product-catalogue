import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { loginSchema } from "../utils/validation/loginSchema";

export default function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = (data) => {
    if (data.user === "admin" && data.password === "12345") {
      sessionStorage.setItem("auth", "true");
      navigate("/catalogue");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-linear-to-tr from-gray-900 via-gray-500 to-gray-900 ">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-80 bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-white/20 animate-fadeIn"
      >
        <h1 className="text-2xl font-extrabold text-center mb-6 text-gray-800">
          Welcome Back!
        </h1>

        {/* Username */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Username"
            {...register("user")}
            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200 outline-none"
          />
          {errors.user && (
            <p className="text-red-500 text-sm mt-1">{errors.user.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="mb-6">
          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200 outline-none"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-linear-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg font-semibold shadow-lg hover:scale-105 transform transition-all duration-200"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-600 mt-4">
          Don't have an account?{" "}
          <span className="text-blue-600 hover:underline cursor-pointer">
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}
