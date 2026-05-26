import API from "../services/api";

import { Link, useNavigate }
from "react-router-dom";

import { useState } from "react";

import { motion }
from "framer-motion";

const Login = () => {

  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response =
        await API.post(
          "/auth/login",
          {
            email,
            password,
          }
        );

      console.log(response.data);

      if (
        response.data ===
        "Login Successful"
      ) {

        localStorage.setItem(
          "isLoggedIn",
          "true"
        );

        localStorage.setItem(
          "userEmail",
          email
        );

        alert("Login Successful ✅");

        navigate("/dashboard");

      } else {

        alert(
          "Invalid Email or Password ❌"
        );
      }

    } catch (error) {

      console.log(error);

      alert("Login Failed ❌");
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 p-5">

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}

        animate={{
          opacity: 1,
          scale: 1,
        }}

        transition={{
          duration: 0.7,
        }}

        className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-md text-white"
      >

        <h1 className="text-4xl font-bold text-center mb-3">
          Welcome Back 👋
        </h1>

        <p className="text-center text-gray-200 mb-8">
          Login to continue managing your expenses
        </p>

        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >

          <div>

            <label className="block mb-2">
              Email
            </label>

            <input
              type="email"

              placeholder="Enter your email"

              value={email}

              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }

              required

              className="w-full p-4 rounded-xl bg-white/20 border border-white/20 outline-none placeholder:text-gray-200"
            />

          </div>

          <div>

            <label className="block mb-2">
              Password
            </label>

            <input
              type="password"

              placeholder="Enter your password"

              value={password}

              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }

              required

              className="w-full p-4 rounded-xl bg-white/20 border border-white/20 outline-none placeholder:text-gray-200"
            />

          </div>

          <button
            type="submit"

            className="w-full bg-white text-black py-4 rounded-2xl font-bold hover:scale-105 transition-all"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-6 text-gray-200">

          Don't have an account?

          <Link
            to="/signup"

            className="font-bold ml-2 text-white"
          >
            Sign Up
          </Link>

        </p>

      </motion.div>

    </div>
  );
};

export default Login;