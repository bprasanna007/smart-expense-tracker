import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Transactions from "./pages/Transactions";
import Settings from "./pages/Settings";
import BudgetPlanner from "./pages/BudgetPlanner";

import Sidebar from "./components/layout/Sidebar";

import { ExpenseProvider } from "./context/ExpenseContext";

// Protected Route

function ProtectedRoute({
  children
}) {

  const isLoggedIn =

    localStorage.getItem(
      "isLoggedIn"
    );

  return isLoggedIn

    ? children

    : <Navigate to="/login" />;
}

// DASHBOARD LAYOUT

function DashboardLayout() {

  return (

    <div className="flex min-h-screen bg-gray-100 dark:bg-slate-900">

      <Sidebar />

      <div className="flex-1 p-6">

        <Routes>

          <Route
            path="/dashboard"

            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/analytics"

            element={
              <ProtectedRoute>
                <Analytics />
              </ProtectedRoute>
            }
          />

          <Route
            path="/transactions"

            element={
              <ProtectedRoute>
                <Transactions />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"

            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />

          {/* NEW BUDGET PLANNER */}

          <Route
            path="/budget-planner"

            element={
              <ProtectedRoute>
                <BudgetPlanner />
              </ProtectedRoute>
            }
          />

        </Routes>

      </div>

    </div>
  );
}

function App() {

  return (

    <ExpenseProvider>

      <BrowserRouter>

        <Routes>

          {/* PUBLIC PAGES */}

          <Route
            path="/"

            element={<Home />}
          />

          <Route
            path="/login"

            element={<Login />}
          />

          <Route
            path="/signup"

            element={<Signup />}
          />

          {/* DASHBOARD PAGES */}

          <Route
            path="/*"

            element={
              <DashboardLayout />
            }
          />

        </Routes>

      </BrowserRouter>

    </ExpenseProvider>
  );
}

export default App;