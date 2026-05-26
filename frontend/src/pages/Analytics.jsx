import API from "../services/api";

import {
  useState,
  useEffect,
} from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Analytics = () => {

  const [budgetData,
    setBudgetData] =
    useState([]);

  const [totalSalary,
    setTotalSalary] =
    useState(0);

  const [totalSavings,
    setTotalSavings] =
    useState(0);

  const [totalEmergency,
    setTotalEmergency] =
    useState(0);

  const [totalInvestment,
    setTotalInvestment] =
    useState(0);

  // FETCH ANALYTICS

  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics =
    async () => {

      try {

        const response =
          await API.get(
            "/budget"
          );

        console.log(
          response.data
        );

        const data =
          response.data;

        setBudgetData(data);

        // CALCULATIONS

        const salaryTotal =
          data.reduce(
            (acc, item) =>

              acc +
              Number(item.salary),

            0
          );

        const savingsTotal =
          data.reduce(
            (acc, item) =>

              acc +
              Number(item.savings),

            0
          );

        const emergencyTotal =
          data.reduce(
            (acc, item) =>

              acc +
              Number(
                item.emergencyExpense
              ),

            0
          );

        const investmentTotal =
          data.reduce(
            (acc, item) =>

              acc +
              Number(item.investment),

            0
          );

        setTotalSalary(
          salaryTotal
        );

        setTotalSavings(
          savingsTotal
        );

        setTotalEmergency(
          emergencyTotal
        );

        setTotalInvestment(
          investmentTotal
        );

      } catch (error) {

        console.log(error);
      }
    };

  // CHART DATA

  const chartData = [

    {
      name: "Savings",
      value: totalSavings,
    },

    {
      name: "Emergency",
      value: totalEmergency,
    },

    {
      name: "Investment",
      value: totalInvestment,
    },
  ];

  const COLORS = [

    "#22c55e",
    "#ef4444",
    "#3b82f6",
  ];

  return (

    <div className="min-h-screen">

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold text-white">
          Analytics Dashboard 📈
        </h1>

        <p className="text-gray-400 mt-2">
          Smart financial analytics and spending insights
        </p>

      </div>

      {/* CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        {/* SALARY */}

        <div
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
            Total Salary
          </h2>

          <h1 className="text-4xl font-bold mt-4">
            ₹{totalSalary}
          </h1>

        </div>

        {/* SAVINGS */}

        <div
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
            Total Savings
          </h2>

          <h1 className="text-4xl font-bold mt-4">
            ₹{totalSavings}
          </h1>

        </div>

        {/* EMERGENCY */}

        <div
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
            Emergency Expense
          </h2>

          <h1 className="text-4xl font-bold mt-4">
            ₹{totalEmergency}
          </h1>

        </div>

        {/* INVESTMENT */}

        <div
          className="
            bg-gradient-to-r
            from-purple-500
            to-indigo-600
            text-white
            p-6
            rounded-3xl
            shadow-2xl
          "
        >

          <h2 className="text-xl">
            Investments
          </h2>

          <h1 className="text-4xl font-bold mt-4">
            ₹{totalInvestment}
          </h1>

        </div>

      </div>

      {/* PIE CHART */}

      <div
        className="
          bg-slate-800
          p-8
          rounded-3xl
          shadow-2xl
        "
      >

        <h2 className="text-3xl font-bold mb-8 text-white">
          Financial Distribution 📊
        </h2>

        <div className="w-full h-[450px]">

          <ResponsiveContainer>

            <PieChart>

              <Pie

                data={chartData}

                dataKey="value"

                cx="50%"

                cy="50%"

                outerRadius={150}

                label
              >

                {
                  chartData.map(
                    (entry, index) => (

                      <Cell
                        key={index}

                        fill={
                          COLORS[index]
                        }
                      />
                    )
                  )
                }

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* AI ANALYSIS */}

      <div
        className="
          mt-10
          bg-slate-800
          p-8
          rounded-3xl
          shadow-2xl
        "
      >

        <h2 className="text-3xl font-bold text-white mb-4">
          AI Financial Analysis 🤖
        </h2>

        <div className="space-y-4 text-lg">

          <p className="text-white">
            ✅ Total records analyzed:
            <span className="font-bold">
              {" "}
              {budgetData.length}
            </span>
          </p>

          <p className="text-white">
            💰 Savings ratio:
            <span className="font-bold">
              {" "}
              {
                totalSalary > 0

                  ? (
                      (
                        totalSavings /
                        totalSalary
                      ) * 100
                    ).toFixed(1)

                  : 0
              }%
            </span>
          </p>

          <p className="text-white">
            🚨 Emergency ratio:
            <span className="font-bold">
              {" "}
              {
                totalSalary > 0

                  ? (
                      (
                        totalEmergency /
                        totalSalary
                      ) * 100
                    ).toFixed(1)

                  : 0
              }%
            </span>
          </p>

          <p className="text-white">
            📈 Financial Health:
            <span className="font-bold text-green-500">
              {" "}

              {
                totalSavings >
                totalEmergency

                  ? "Healthy"

                  : "Needs Improvement"
              }

            </span>
          </p>

        </div>

      </div>

    </div>
  );
};

export default Analytics;