import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import Field from "../components/common/Field";
import axios from "axios";
import Logo from "../assets/logo-2.svg";
import useAuth from "../hooks/useAuth";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    handleSubmit,
    register,
    setError,
    formState: { errors },
    watch,
  } = useForm();
  const { setAuth } = useAuth();

  const submitForm = async (formData) => {
    const { email, fname, password } = formData; // exclude confirmPassword

    setLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/auth/signup`,
        { email, name: fname, password }
      );
      console.log(res)

      if (res.status === 201) {
        const { user } = res.data;
        const authToken = res?.data?.accessToken;
        const refreshToken = res?.data?.refreshToken;
        console.log(user, authToken, refreshToken)

        setAuth({ user, authToken, refreshToken });
        navigate("/editProfile");
      }
    } catch (e) {
      const message =
        e.response?.data?.message || "Registration failed. Try again.";
      setError("root.serverError", { type: "server", message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-8 sm:px-6 lg:px-8">
      <div className="signup-container">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <img src={Logo} alt="PhotoBooth" className="h-[51px]" />
        </div>

        {/* Form */}
        <div className="bg-white p-6 border border-gray-300 mb-3">
          <h2 className="text-center font-semibold text-gray-500 text-lg mb-4">
            Sign up to see photos and videos from your friends.
          </h2>

          <form onSubmit={handleSubmit(submitForm)}>
            {/* Email */}
            <Field error={errors.email}>
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email address",
                  },
                })}
                type="text"
                placeholder="Email"
                className={`form-input ${errors.email && "border-red-500"}`}
              />
            </Field>

            {/* Name */}
            <Field error={errors.fname}>
              <input
                {...register("fname", { required: "Full name is required" })}
                type="text"
                placeholder="Full Name"
                className={`form-input ${errors.fname && "border-red-500"}`}
              />
            </Field>

            {/* Password */}
            <Field error={errors.password}>
              <div className="relative">
                <input
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 8, message: "At least 8 characters" },
                  })}
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className={`form-input ${
                    errors.password && "border-red-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute inset-y-0 right-0 px-3 text-gray-500 text-xs"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </Field>

            {/* Confirm Password (frontend only) */}
            <Field error={errors.confirmPassword}>
              <div className="relative">
                <input
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === watch("password") || "Passwords do not match",
                  })}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className={`form-input ${
                    errors.confirmPassword && "border-red-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((p) => !p)}
                  className="absolute inset-y-0 right-0 px-3 text-gray-500 text-xs"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </Field>

            {/* Server error */}
            {errors.root?.serverError && (
              <p className="text-red-500 text-sm mt-2">
                {errors.root.serverError.message}
              </p>
            )}

            {/* Submit */}
            <button type="submit" className="signup-button" disabled={loading}>
              {loading ? "Signing up..." : "Sign up"}
            </button>
          </form>
        </div>

        {/* Login link */}
        <div className="bg-white p-6 border border-gray-300 text-center mb-4 rounded-md">
          <p className="text-sm">
            Have an account?{" "}
            <Link to="/login" className="text-blue-500 font-semibold">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
