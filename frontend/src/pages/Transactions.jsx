import { useState } from "react";

import { useExpense } from "../context/ExpenseContext";

import { Trash2 } from "lucide-react";

import API from "../services/api";

const Transactions = () => {

 const {
  transactions,
  setTransactions,
  fetchTransactions,
} = useExpense();

  const [file, setFile] =
    useState(null);

  // DELETE TRANSACTION
  const handleDelete = (id) => {

    const updatedTransactions =
      transactions.filter(
        (item) => item.id !== id
      );

    setTransactions(
      updatedTransactions
    );
  };

  // CSV UPLOAD
  const handleUpload =
    async () => {

      if (!file) {

        alert(
          "Choose CSV File"
        );

        return;
      }

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      try {

        await API.post(
          "/csv/upload",
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        alert(
          "CSV Uploaded Successfully ✅"
        );
        fetchTransactions();

      } catch (error) {

        console.log(error);

        alert(
          "Upload Failed ❌"
        );
      }
    };

  // TOTAL INCOME
  const income = transactions
    .filter(
      (item) =>
        item.type === "income"
    )
    .reduce(
      (acc, item) =>
        acc + item.amount,
      0
    );

  // TOTAL EXPENSE
  const expense = transactions
    .filter(
      (item) =>
        item.type === "expense"
    )
    .reduce(
      (acc, item) =>
        acc + item.amount,
      0
    );

  return (

    <div className="min-h-screen">

      {/* HEADING */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold dark:text-white">
          Transactions 📑
        </h1>

        <p className="text-gray-500 mt-2">
          Manage all your income and expenses
        </p>

      </div>

      {/* CSV UPLOAD */}

      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-2xl mb-10">

        <h2 className="text-2xl font-bold mb-5 dark:text-white">
          Upload Bank Statement CSV
        </h2>

        <input
          type="file"
          accept=".csv"
          onChange={(e) =>
            setFile(
              e.target.files[0]
            )
          }
          className="mb-4"
        />

        <br />

        <button
          onClick={handleUpload}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-6
            py-3
            rounded-2xl
            transition-all
          "
        >
          Upload CSV
        </button>

      </div>

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        {/* TOTAL */}

        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-3xl shadow-2xl">

          <h2 className="text-xl">
            Total Transactions
          </h2>

          <h1 className="text-4xl font-bold mt-4">
            {transactions.length}
          </h1>

        </div>

        {/* INCOME */}

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-3xl shadow-2xl">

          <h2 className="text-xl">
            Income
          </h2>

          <h1 className="text-4xl font-bold mt-4">
            ₹{income}
          </h1>

        </div>

        {/* EXPENSE */}

        <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white p-6 rounded-3xl shadow-2xl">

          <h2 className="text-xl">
            Expenses
          </h2>

          <h1 className="text-4xl font-bold mt-4">
            ₹{expense}
          </h1>

        </div>

      </div>

      {/* TRANSACTION TABLE */}

      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 overflow-x-auto">

        <h2 className="text-3xl font-bold mb-8 dark:text-white">
          Transaction History
        </h2>

        <table className="w-full">

          <thead>

            <tr className="border-b dark:border-slate-700">

              <th className="text-left py-4 dark:text-white">
                Title
              </th>

              <th className="text-left py-4 dark:text-white">
                Category
              </th>

              <th className="text-left py-4 dark:text-white">
                Type
              </th>

              <th className="text-left py-4 dark:text-white">
                Amount
              </th>

              <th className="text-left py-4 dark:text-white">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {
              transactions.map(
                (item) => (

                  <tr
                    key={item.id}
                    className="
                      border-b
                      dark:border-slate-700
                      hover:bg-gray-100
                      dark:hover:bg-slate-700
                      transition-all
                    "
                  >

                    <td className="py-5 dark:text-white">
                      {item.title}
                    </td>

                    <td className="py-5 dark:text-white">
                      {item.category}
                    </td>

                    <td className="py-5">

                      <span
                        className={`
                          px-4
                          py-2
                          rounded-xl
                          text-white
                          text-sm
                          ${
                            item.type ===
                            "income"
                              ? "bg-green-500"
                              : "bg-red-500"
                          }
                        `}
                      >

                        {item.type}

                      </span>

                    </td>

                    <td
                      className={`
                        py-5
                        font-bold
                        ${
                          item.type ===
                          "income"
                            ? "text-green-500"
                            : "text-red-500"
                        }
                      `}
                    >
                      ₹{item.amount}
                    </td>

                    <td className="py-5">

                      <button
                        onClick={() =>
                          handleDelete(
                            item.id
                          )
                        }
                        className="
                          bg-red-500
                          hover:bg-red-600
                          text-white
                          p-3
                          rounded-xl
                          transition-all
                        "
                      >

                        <Trash2 size={18} />

                      </button>

                    </td>

                  </tr>
                )
              )
            }

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Transactions;