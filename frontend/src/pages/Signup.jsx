import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

const Signup = () => {

  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSignup = async (e) => {

  e.preventDefault();

  try {

    const response =
      await API.post(
        "/auth/signup",
        {
          name,
          email,
          password,
        }
      );

    console.log(response.data);

    alert("Signup Successful");

  } catch (error) {

    console.log(error);

    alert("Signup Failed");
  }
};

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-700 p-5">

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-md text-white"
      >

        <h1 className="text-4xl font-bold text-center mb-3">
          Create Account 🚀
        </h1>

        <p className="text-center text-gray-200 mb-8">
          Start tracking your expenses smarter
        </p>

        <form
          onSubmit={handleSignup}
          className="space-y-5"
        >

          <div>

            <label className="block mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="w-full p-4 rounded-xl bg-white/20 border border-white/20 outline-none placeholder:text-gray-200"
            />

          </div>

          <div>

            <label className="block mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full p-4 rounded-xl bg-white/20 border border-white/20 outline-none placeholder:text-gray-200"
            />

          </div>

          <div>

            <label className="block mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full p-4 rounded-xl bg-white/20 border border-white/20 outline-none placeholder:text-gray-200"
            />

          </div>

          <button
            type="submit"
            className="w-full bg-white text-black py-4 rounded-2xl font-bold hover:scale-105 transition-all"
          >
            Create Account
          </button>

        </form>

        <p className="text-center mt-6 text-gray-200">

          Already have an account?

          <Link
            to="/login"
            className="font-bold ml-2 text-white"
          >
            Login
          </Link>

        </p>

      </motion.div>

    </div>
  );
};

export default Signup;