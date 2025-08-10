import { useForm } from "react-hook-form";
import Logo from "../assets/logo.svg";
import Field from "../components/common/Field";
import { Link, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import axios from "axios";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm();
  const navigate = useNavigate();
  const { setAuth } = useAuth();

  const submitForm = async (formData) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/auth/login`,
        formData
      );
      
      if (response.status === 200) {
        const { user } = response.data;
        const authToken = response?.data?.accessToken;
        const refreshToken = response?.data?.refreshToken;
      

        setAuth({ user, authToken, refreshToken });
        navigate("/");
      }
    } catch (e) {
      console.log(e);
      setError("root.random", {
        type: "random",
        message: `user with email ${formData.email} is not found`,
      });
    }
  };
  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="login-container rounded-md">
        <div className="flex justify-center mb-8">
          <img src={Logo} alt="PhotoBooth" className="h-[51px]" />
        </div>

        <div className="bg-white p-6 border border-gray-300 mb-3 rounded-md">
          <form onSubmit={handleSubmit(submitForm)}>
            <div className="mb-3">
              <div className="relative">
                <Field error={errors.email}>
                  <input
                    {...register("email", {
                      required: "Email is required",
                    })}
                    type="email"
                    name="email"
                    className={`form-input ${
                      errors.email ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="Phone number, username, or email"
                    aria-label="Phone number, username, or email"
                  />
                </Field>
              </div>
            </div>

            <div className="mb-3">
              <div className="relative">
                <Field error={errors.password}>
                  <input
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Your password must be at least 8 character",
                      },
                    })}
                    type="password"
                    autoComplete="true"
                    name="password"
                    className={`form-input ${
                      errors.password ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="Password"
                    aria-label="Password"
                  />
                </Field>
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 text-xs cursor-pointer"
                >
                  Show
                </button>
              </div>
            </div>

            <p className="text-red-500 my-2 text-sm">
              {errors?.root?.random?.message}
            </p>

            <div className="mb-4">
              <button type="submit" className="login-button cursor-pointer">
                Log in
              </button>
            </div>

            <div className="or-separator">OR</div>

            <div className="mb-4">
              <button type="submit" className="login-button">
                Log in with Google
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white p-6 border border-gray-300 text-center ">
          <p className="text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-500 font-semibold cursor-pointer">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
