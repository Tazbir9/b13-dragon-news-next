"use client";
import React from "react";
import { authClient } from "@/lib/auth-client";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
const LoginPage = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

const [isShowPassword, setIsShowPassword] = useState(false);
  const handleLoginFunc = async (data) => {
    console.log(data);

    const { data: res, error } = await authClient.signIn.email({
      email: data.email, // required, The email address of the user.
      password: data.password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
      rememberMe: true, // If false, the user will be signed out when the browser is closed. (optional) (default: true)
      callbackURL: "/", // An optional URL to redirect to after the user signs in. (optional)
    });
    console.log(res, error);
  };

  return (
    <div className="container mx-auto flex justify-center items-center min-h-[80vh] bg-slate-100">
      <div className="p-4 rounded-xl bg-white ">
        <h2 className="text-center font-bold text-3xl">Login your account</h2>
        <form
          onSubmit={handleSubmit(handleLoginFunc)}
          className="flex flex-col gap-4 mt-4"
        >
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email Address</legend>
            <input
              type="email"
              className="input"
              placeholder="Type here email"
              {...register("email", { required: "Email is required" })}
            />
          </fieldset>
          {errors.email && (
            <p className="text-red-500">{errors.email.message}</p>
          )}
          <fieldset className="fieldset relative">
            <legend className="fieldset-legend">Password</legend>
            <input
              type={isShowPassword ? "text" : "password"}
              className="input"
              name="password"
              placeholder="Type here password"
              {...register("password", { required: "Password is required" })}
            />
            <span className="cursor-pointer absolute right-2 top-4 cursor-pointer" onClick={()=> setIsShowPassword(!isShowPassword)}> {isShowPassword ? <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash> } </span>
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </fieldset>
          <button
            type="button"
            className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-slate-800 text-white"
            onClick={() => setIsShowPassword(!isShowPassword)}
          >
            {isShowPassword ? "Hide" : "Show"} Password
          </button>
          <button className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-slate-800 text-white">
            Login
          </button>
        </form>
        <p className="text-center mt-3">
          Don't have an account?{" "}
          <a href="/register" className="text-blue-500 hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
