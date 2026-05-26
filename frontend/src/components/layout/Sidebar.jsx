import { Link, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  BarChart3,
  Receipt,
  Wallet,
  Settings,
  LogOut,
} from "lucide-react";

const Sidebar = () => {

  const location =
    useLocation();

  // MENU ITEMS

  const menuItems = [

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={22} />,
    },

    {
      name: "Analytics",
      path: "/analytics",
      icon: <BarChart3 size={22} />,
    },

    {
      name: "Transactions",
      path: "/transactions",
      icon: <Receipt size={22} />,
    },

    {
      name: "Budget Planner",
      path: "/budget-planner",
      icon: <Wallet size={22} />,
    },

    {
      name: "Settings",
      path: "/settings",
      icon: <Settings size={22} />,
    },
  ];

  // LOGOUT

  const handleLogout = () => {

    localStorage.removeItem(
      "isLoggedIn"
    );

    window.location.href =
      "/login";
  };

  return (

    <div className="w-72 min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-6 shadow-2xl">

      {/* LOGO */}

      <div className="mb-12">

        <h1 className="text-3xl font-bold">
          Smart Tracker
        </h1>

        <p className="text-gray-400 mt-2">
          Manage your finance smartly
        </p>

      </div>

      {/* MENU */}

      <div className="space-y-4">

        {
          menuItems.map(
            (item, index) => (

              <Link
                key={index}

                to={item.path}

                className={`

                  flex
                  items-center
                  gap-4
                  p-4
                  rounded-2xl
                  transition-all
                  duration-300

                  ${
                    location.pathname ===
                    item.path

                      ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-xl"

                      : "hover:bg-slate-700"
                  }

                `}
              >

                {item.icon}

                <span className="font-semibold text-lg">
                  {item.name}
                </span>

              </Link>
            )
          )
        }

      </div>

      {/* LOGOUT */}

      <div className="mt-20">

        <button

          onClick={handleLogout}

          className="
            w-full
            bg-red-500
            hover:bg-red-600
            py-4
            rounded-2xl
            flex
            items-center
            justify-center
            gap-3
            font-bold
            transition-all
            hover:scale-105
          "
        >

          <LogOut size={22} />

          Logout

        </button>

      </div>

    </div>
  );
};

export default Sidebar;