import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import { FaGoogle } from "react-icons/fa";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const responseGoogle = async (authResult: any) => {
    setLoading(true);
    try {
      const result = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        { code: authResult["code"] },
      );
      localStorage.setItem("token", result.data.token);
      toast.success("Login successful");
      setLoading(false);
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Login failed, Please try again");
      setLoading(false);
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: responseGoogle,
    onError: responseGoogle,
    flow: "auth-code",
  });
  return (
    <div className="flex items-center justify-center min-h-screen bg-white px-4">
      <div className="max-w-sm w-full space-y-6">
        <div>
          <h1 className="text-center text-3xl font-bold text-[#E23774]">
            ZomatoClone
          </h1>
          <p className="text-center text-gray-500 text-sm">
            Login or register to continue
          </p>

          <button
            onClick={googleLogin}
            disabled={loading}
            className="w-full bg-[#E23774] text-white px-2 py-2 rounded-md flex items-center justify-center gap-2 cursor-pointer hover:bg-[#d87e9e] transition-all duration-300"
          >
            <FaGoogle size={20} />
            {loading ? "Signing in..." : "Continue with Google"}
          </button>

          <p className="text-center text-gray-500 text-sm">
            By continuing, you agree to our{" "}
            <span className="text-[#E23774]">Terms of Service</span> and{" "}
            <span className="text-[#E23774]">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
