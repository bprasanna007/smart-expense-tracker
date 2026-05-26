import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {

  return (

    <div className="min-h-screen bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white overflow-hidden">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6">

        <h1 className="text-3xl font-bold">
          Smart Expense Tracker
        </h1>

        <div className="flex gap-4">

          <Link
            to="/login"
            className="bg-white text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition-all"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-black text-white px-5 py-2 rounded-xl font-semibold hover:scale-105 transition-all"
          >
            Sign Up
          </Link>

        </div>

      </nav>

      {/* Hero */}
      <div className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-20">

        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-xl"
        >

          <h1 className="text-6xl font-extrabold leading-tight mb-6">

            Track Your <br />

            Expenses Like <br />

            A Pro 💸

          </h1>

          <p className="text-lg text-gray-200 mb-8 leading-8">

            Manage your income, expenses, savings,
            budgets and analytics in one modern
            dashboard.

          </p>

          <div className="flex gap-5">

            <Link
              to="/signup"
              className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="border border-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-black transition-all"
            >
              Login
            </Link>

          </div>

        </motion.div>

        {/* Right Card */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="mt-16 md:mt-0"
        >

          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 w-[350px] shadow-2xl">

            <h2 className="text-2xl font-bold mb-6">
              Monthly Overview
            </h2>

            <div className="space-y-5">

              <div className="bg-white/20 p-4 rounded-xl">

                <p>Total Balance</p>

                <h3 className="text-3xl font-bold">
                  ₹50,000
                </h3>

              </div>

              <div className="flex gap-4">

                <div className="bg-green-500/30 p-4 rounded-xl flex-1">

                  <p>Income</p>

                  <h3 className="text-2xl font-bold">
                    ₹80K
                  </h3>

                </div>

                <div className="bg-red-500/30 p-4 rounded-xl flex-1">

                  <p>Expense</p>

                  <h3 className="text-2xl font-bold">
                    ₹30K
                  </h3>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

      {/* Features */}
      <div className="px-10 md:px-20 py-20">

        <h2 className="text-4xl font-bold text-center mb-14">
          Powerful Features 🚀
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/20 hover:scale-105 transition-all">

            <h3 className="text-2xl font-bold mb-4">
              Expense Tracking
            </h3>

            <p className="text-gray-200 leading-7">
              Add and manage daily expenses with
              powerful analytics and reports.
            </p>

          </div>

          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/20 hover:scale-105 transition-all">

            <h3 className="text-2xl font-bold mb-4">
              Advanced Analytics
            </h3>

            <p className="text-gray-200 leading-7">
              Visualize spending using charts and reports.
            </p>

          </div>

          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/20 hover:scale-105 transition-all">

            <h3 className="text-2xl font-bold mb-4">
              Secure Dashboard
            </h3>

            <p className="text-gray-200 leading-7">
              Protected routes and secure authentication.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Home;