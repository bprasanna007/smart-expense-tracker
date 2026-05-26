import API from "../services/api";

import { motion } from "framer-motion";

import {
  useState,
  useEffect,
} from "react";

const Dashboard = () => {

  const [transactions,
    setTransactions] =
    useState([]);

  const [title, setTitle] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [type, setType] =
    useState("expense");

  // FETCH TRANSACTIONS

  const fetchTransactions =
    async () => {

      try {

        const response =
          await API.get(
            "/transactions"
          );

        setTransactions(
          response.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  // LOAD DATA

  useEffect(() => {

    fetchTransactions();

  }, []);

  // ADD TRANSACTION

  const handleAddExpense =
    async (e) => {

      e.preventDefault();

      if (
        !title ||
        !amount ||
        !category
      ) {

        alert(
          "Please fill all fields"
        );

        return;
      }

      try {

        const newTransaction = {

          title,

          amount:
            Number(amount),

          category,

          type,
        };

        await API.post(
          "/transactions",
          newTransaction
        );

        alert(
          "Transaction Added ✅"
        );

        fetchTransactions();

        setTitle("");
        setAmount("");
        setCategory("");
        setType("expense");

      } catch (error) {

        console.log(error);

        alert(
          "Failed to add transaction ❌"
        );
      }
    };

  // RAZORPAY PAYMENT

  const handlePayment =
    async () => {

      try {

        const response =
          await API.post(
            "/payment/create-order?amount=500"
          );

        console.log(
          response.data
        );

        const data =
          response.data;

        const options = {

          key:
            "rzp_test_StxD7ms6Hb7evt",

          amount:
            data.amount,

          currency:
            data.currency,

          name:
            "Expense Tracker",

          description:
            "Premium Payment",

          order_id:
            data.id,

          handler:
            function (response) {

              alert(
                "Payment Successful ✅"
              );

              console.log(
                response
              );
            },

          prefill: {

            name:
              "Prasanna",

            email:
              "prasanna@gmail.com",

            contact:
              "9999999999",
          },

          theme: {
            color:
              "#2563eb",
          },
        };

        const razorpay =

          new window.Razorpay(
            options
          );

        razorpay.open();

      } catch (error) {

        console.log(error);

        alert(
          "Payment Failed ❌"
        );
      }
    };

  // CALCULATIONS

  const income =
    transactions

      .filter(
        (item) =>
          item.type ===
          "income"
      )

      .reduce(
        (acc, item) =>
          acc + item.amount,
        0
      );

  const expense =
    transactions

      .filter(
        (item) =>
          item.type ===
          "expense"
      )

      .reduce(
        (acc, item) =>
          acc + item.amount,
        0
      );

  const balance =
    income - expense;

  return (

    <div className="min-h-screen">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-10">

        <div>

          <h1 className="text-4xl font-bold dark:text-white">
            Dashboard 💰
          </h1>

          <p className="text-gray-500 mt-2">
            Track your expenses smartly
          </p>

        </div>

        {/* PAYMENT BUTTON */}

        <button
          onClick={handlePayment}

          className="
            bg-green-600
            hover:bg-green-700
            text-white
            px-6
            py-3
            rounded-2xl
            font-bold
            transition-all
          "
        >

          Pay ₹500

        </button>

      </div>

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        {/* BALANCE */}

        <motion.div
          whileHover={{
            scale: 1.05
          }}

          className="
            bg-gradient-to-r
            from-blue-500
            to-indigo-600
            text-white
            p-6
            rounded-3xl
            shadow-2xl
          "
        >

          <h2 className="text-xl">
            Total Balance
          </h2>

          <h1 className="text-4xl font-bold mt-4">
            ₹{balance}
          </h1>

        </motion.div>

        {/* INCOME */}

        <motion.div
          whileHover={{
            scale: 1.05
          }}

          className="
            bg-gradient-to-r
            from-green-500
            to-emerald-600
            text-white
            p-6
            rounded-3xl
            shadow-2xl
          "
        >

          <h2 className="text-xl">
            Total Income
          </h2>

          <h1 className="text-4xl font-bold mt-4">
            ₹{income}
          </h1>

        </motion.div>

        {/* EXPENSE */}

        <motion.div
          whileHover={{
            scale: 1.05
          }}

          className="
            bg-gradient-to-r
            from-red-500
            to-pink-600
            text-white
            p-6
            rounded-3xl
            shadow-2xl
          "
        >

          <h2 className="text-xl">
            Total Expense
          </h2>

          <h1 className="text-4xl font-bold mt-4">
            ₹{expense}
          </h1>

        </motion.div>

      </div>

      {/* FORM + TRANSACTIONS */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* ADD TRANSACTION */}

        <motion.div
          initial={{
            opacity: 0,
            y: 80
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          className="
            bg-white
            dark:bg-slate-800
            p-8
            rounded-3xl
            shadow-2xl
          "
        >

          <h2 className="text-3xl font-bold mb-6 dark:text-white">
            Add Transaction
          </h2>

          <form
            onSubmit={
              handleAddExpense
            }

            className="space-y-5"
          >

            <input
              type="text"

              placeholder="Title"

              value={title}

              onChange={(e) =>
                setTitle(
                  e.target.value
                )
              }

              className="
                w-full
                border
                dark:bg-slate-700
                dark:text-white
                p-4
                rounded-2xl
                outline-none
              "
            />

            <input
              type="number"

              placeholder="Amount"

              value={amount}

              onChange={(e) =>
                setAmount(
                  e.target.value
                )
              }

              className="
                w-full
                border
                dark:bg-slate-700
                dark:text-white
                p-4
                rounded-2xl
                outline-none
              "
            />

            <input
              type="text"

              placeholder="Category"

              value={category}

              onChange={(e) =>
                setCategory(
                  e.target.value
                )
              }

              className="
                w-full
                border
                dark:bg-slate-700
                dark:text-white
                p-4
                rounded-2xl
                outline-none
              "
            />

            <select
              value={type}

              onChange={(e) =>
                setType(
                  e.target.value
                )
              }

              className="
                w-full
                border
                dark:bg-slate-700
                dark:text-white
                p-4
                rounded-2xl
                outline-none
              "
            >

              <option value="expense">
                Expense
              </option>

              <option value="income">
                Income
              </option>

            </select>

            <button
              type="submit"

              className="
                w-full
                bg-gradient-to-r
                from-blue-600
                to-purple-600
                text-white
                py-4
                rounded-2xl
                font-bold
                hover:scale-105
                transition-all
              "
            >

              Add Transaction

            </button>

          </form>

        </motion.div>

        {/* TRANSACTION LIST */}

        <motion.div
          initial={{
            opacity: 0,
            y: 80
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          className="
            bg-white
            dark:bg-slate-800
            p-8
            rounded-3xl
            shadow-2xl
          "
        >

          <h2 className="text-3xl font-bold mb-6 dark:text-white">
            Recent Transactions
          </h2>

          <div className="space-y-5 max-h-[500px] overflow-y-auto">

            {
              transactions.map(
                (item) => (

                  <div
                    key={item.id}

                    className="
                      flex
                      justify-between
                      items-center
                      bg-gray-100
                      dark:bg-slate-700
                      p-5
                      rounded-2xl
                    "
                  >

                    <div>

                      <h3 className="font-bold dark:text-white">
                        {item.title}
                      </h3>

                      <p className="text-gray-500 dark:text-gray-300 text-sm">
                        {item.category}
                      </p>

                    </div>

                    <div
                      className={
                        item.type ===
                        "income"

                          ? "text-green-500 font-bold text-xl"

                          : "text-red-500 font-bold text-xl"
                      }
                    >

                      ₹{item.amount}

                    </div>

                  </div>
                )
              )
            }

          </div>

        </motion.div>

      </div>

    </div>
  );
};

export default Dashboard;