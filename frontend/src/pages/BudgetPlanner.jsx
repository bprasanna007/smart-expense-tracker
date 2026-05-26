import API from "../services/api";

import {
  useState,
  useEffect,
} from "react";

import {
  motion,
} from "framer-motion";

const BudgetPlanner = () => {

  const [salary,
    setSalary] =
    useState("");

  const [food,
    setFood] =
    useState("");

  const [study,
    setStudy] =
    useState("");

  const [investment,
    setInvestment] =
    useState("");

  const [emergencyExpense,
    setEmergencyExpense] =
    useState("");

  const [savings,
    setSavings] =
    useState(0);

  const [remainingBalance,
    setRemainingBalance] =
    useState(0);

  const [message,
    setMessage] =
    useState("");

  const [smartAdvice,
    setSmartAdvice] =
    useState("");

  const [budgetHistory,
    setBudgetHistory] =
    useState([]);

  // FETCH BUDGET HISTORY

  useEffect(() => {

    fetchBudgetPlans();

  }, []);

  const fetchBudgetPlans =
    async () => {

      try {

        const response =
          await API.get(
            "/budget"
          );

        setBudgetHistory(
          response.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  // CALCULATE + SAVE

  const handleCalculate =
    async () => {

      const totalSalary =
        Number(salary);

      const totalFood =
        Number(food);

      const totalStudy =
        Number(study);

      const totalInvestment =
        Number(investment);

      const emergency =
        Number(emergencyExpense);

      const plannedExpenses =

        totalFood +
        totalStudy +
        totalInvestment;

      const remaining =

        totalSalary -
        plannedExpenses;

      const finalBalance =

        remaining -
        emergency;

      setSavings(
        remaining
      );

      setRemainingBalance(
        finalBalance
      );

      let advice = "";

      let warning = "";

      // SMART WARNINGS

      if (finalBalance < 0) {

        warning =
          "🚨 Critical Alert: Expenses exceeded salary.";

        advice =
          "Reduce non-essential expenses immediately and avoid unnecessary spending.";

      } else if (
        finalBalance < 5000
      ) {

        warning =
          "⚠️ Emergency expense affected your savings.";

        advice =
          "Try reducing travel and entertainment expenses this month.";

      } else if (
        finalBalance < 10000
      ) {

        warning =
          "💡 Your budget is balanced, but savings can improve.";

        advice =
          "Maintain emergency funds and avoid impulsive purchases.";

      } else {

        warning =
          "✅ Excellent budgeting! Financial condition looks healthy.";

        advice =
          "Your salary planning and savings management are very good.";
      }

      setMessage(
        warning
      );

      setSmartAdvice(
        advice
      );

      // SAVE TO DATABASE

      try {

        await API.post(
          "/budget",
          {

            salary:
              totalSalary,

            food:
              totalFood,

            study:
              totalStudy,

            investment:
              totalInvestment,

            emergencyExpense:
              emergency,

            savings:
              remaining,

            remainingBalance:
              finalBalance,

            smartAdvice:
              advice,
          }
        );

        alert(
          "Budget Plan Saved ✅"
        );

        fetchBudgetPlans();

      } catch (error) {

        console.log(error);

        alert(
          "Failed to save budget ❌"
        );
      }
    };

  return (

    <div className="min-h-screen">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold dark:text-white">
          Budget Planner 📊
        </h1>

        <p className="text-gray-500 mt-2">
          Smart salary split-up and AI budgeting management
        </p>

      </div>

      {/* MAIN CARD */}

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
          rounded-3xl
          shadow-2xl
          p-10
          max-w-4xl
        "
      >

        {/* SALARY */}

        <div className="mb-6">

          <label className="block mb-2 font-semibold dark:text-white">
            Monthly Salary
          </label>

          <input
            type="number"

            placeholder="Enter Salary"

            value={salary}

            onChange={(e) =>
              setSalary(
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

        </div>

        {/* FOOD */}

        <div className="mb-6">

          <label className="block mb-2 font-semibold dark:text-white">
            Food & Medicine
          </label>

          <input
            type="number"

            placeholder="Enter Amount"

            value={food}

            onChange={(e) =>
              setFood(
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

        </div>

        {/* STUDY */}

        <div className="mb-6">

          <label className="block mb-2 font-semibold dark:text-white">
            Study & Travel
          </label>

          <input
            type="number"

            placeholder="Enter Amount"

            value={study}

            onChange={(e) =>
              setStudy(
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

        </div>

        {/* INVESTMENT */}

        <div className="mb-6">

          <label className="block mb-2 font-semibold dark:text-white">
            Investment
          </label>

          <input
            type="number"

            placeholder="Enter Amount"

            value={investment}

            onChange={(e) =>
              setInvestment(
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

        </div>

        {/* EMERGENCY */}

        <div className="mb-6">

          <label className="block mb-2 font-semibold dark:text-white">
            Emergency Expense
          </label>

          <input
            type="number"

            placeholder="Bike Repair / Hospital / Emergency"

            value={emergencyExpense}

            onChange={(e) =>
              setEmergencyExpense(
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

        </div>

        {/* BUTTON */}

        <button

          onClick={
            handleCalculate
          }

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

          Calculate Smart Budget

        </button>

        {/* RESULT CARDS */}

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* SAVINGS */}

          <div
            className="
              bg-green-100
              dark:bg-slate-700
              p-6
              rounded-3xl
            "
          >

            <h2 className="text-2xl font-bold dark:text-white">
              Planned Savings 💰
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-green-600">
              ₹{savings}
            </h1>

          </div>

          {/* REMAINING */}

          <div
            className="
              bg-blue-100
              dark:bg-slate-700
              p-6
              rounded-3xl
            "
          >

            <h2 className="text-2xl font-bold dark:text-white">
              Remaining Balance 📉
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-blue-600">
              ₹{remainingBalance}
            </h1>

          </div>

        </div>

        {/* SMART MESSAGE */}

        <div
          className="
            mt-6
            bg-yellow-100
            dark:bg-slate-700
            p-5
            rounded-2xl
          "
        >

          <p className="font-semibold dark:text-white">
            {message}
          </p>

        </div>

        {/* AI ADVICE */}

        <div
          className="
            mt-6
            bg-purple-100
            dark:bg-slate-700
            p-5
            rounded-2xl
          "
        >

          <h3 className="font-bold text-lg dark:text-white">
            AI Financial Advice 🤖
          </h3>

          <p className="mt-2 dark:text-white">
            {smartAdvice}
          </p>

        </div>

      </motion.div>

      {/* BUDGET HISTORY */}

      <div className="mt-10">

        <h2 className="text-3xl font-bold dark:text-white mb-6">
          Budget History 📜
        </h2>

        <div className="space-y-5">

          {
            budgetHistory.map(
              (item) => (

                <div

                  key={item.id}

                  className="
                    bg-white
                    dark:bg-slate-700
                    shadow-xl
                    rounded-3xl
                    p-6
                  "
                >

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                    <div>

                      <p className="text-gray-500">
                        Salary
                      </p>

                      <h3 className="font-bold text-xl dark:text-white">
                        ₹{item.salary}
                      </h3>

                    </div>

                    <div>

                      <p className="text-gray-500">
                        Savings
                      </p>

                      <h3 className="font-bold text-green-600 text-xl">
                        ₹{item.savings}
                      </h3>

                    </div>

                    <div>

                      <p className="text-gray-500">
                        Emergency
                      </p>

                      <h3 className="font-bold text-red-500 text-xl">
                        ₹{item.emergencyExpense}
                      </h3>

                    </div>

                    <div>

                      <p className="text-gray-500">
                        Remaining
                      </p>

                      <h3 className="font-bold text-blue-600 text-xl">
                        ₹{item.remainingBalance}
                      </h3>

                    </div>

                  </div>

                  <div className="mt-4">

                    <p className="font-semibold dark:text-white">
                      🤖 {item.smartAdvice}
                    </p>

                  </div>

                </div>
              )
            )
          }

        </div>

      </div>

    </div>
  );
};

export default BudgetPlanner;