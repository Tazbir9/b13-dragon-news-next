"use client";
import React from "react";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const handleRegisterFunc = async (data) => {
    console.log(data);
    const { name, photoUrl, email, password } = data;

    const { data: res, error } = await authClient.signUp.email({
      name: name, // required, The name of the user.
      email: email, // required, The email address of the user.
      password: password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
      image: photoUrl, // An optional profile image of the user.
      callbackURL: "/", // An optional URL to redirect to after the user signs up.
    });
    console.log(res, error);
    if (error) {
        alert(error.message);
    }
    if (res) {
        alert("Registration successful! Please check your email to verify your account.");
    }
  };
  const [isShowPassword, setIsShowPassword] = useState(false);
  return (
    <div className="container mx-auto flex justify-center items-center min-h-[80vh] bg-slate-100">
      <div className="p-4 rounded-xl bg-white ">
        <h2 className="text-center font-bold text-3xl">
          Register your account
        </h2>
        <form
          onSubmit={handleSubmit(handleRegisterFunc)}
          className="flex flex-col gap-4 mt-4"
        >
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Name</legend>
            <input
              type="text"
              className="input"
              placeholder="Type here name"
              {...register("name", { required: "Name is required" })}
            />
          </fieldset>
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Photo Url</legend>
            <input
              type="url"
              className="input"
              placeholder="Type here photo url"
              {...register("photoUrl", { required: "Photo URL is required" })}
            />
          </fieldset>
          {errors.photoUrl && (
            <p className="text-red-500">{errors.photoUrl.message}</p>
          )}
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
            <span className="cursor-pointer absolute right-9 top-4 cursor-pointer" onClick={()=> setIsShowPassword(!isShowPassword)}> {isShowPassword ? <FaEye></FaEye> : <FaEyeSlash></FaEyeSlash> } </span>
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </fieldset>
          <button className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-slate-800 text-white">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
