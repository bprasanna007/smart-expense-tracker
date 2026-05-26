import {
  useState,
  useEffect,
} from "react";

import {
  Moon,
  Sun,
  Bell,
  User,
  Shield,
  LogOut,
  Palette,
  Eye,
  Volume2,
  Globe,
} from "lucide-react";

const Settings = () => {

  // user
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // states
  const [darkMode, setDarkMode] =
    useState(
      localStorage.getItem("theme") ===
        "dark"
    );

  const [themeColor, setThemeColor] =
    useState(
      localStorage.getItem(
        "themeColor"
      ) || "blue"
    );

  const [fontSize, setFontSize] =
    useState(
      localStorage.getItem("fontSize") ||
        "medium"
    );

  const [language, setLanguage] =
    useState(
      localStorage.getItem("language") ||
        "English"
    );

  const [notifications, setNotifications] =
    useState(
      localStorage.getItem(
        "notifications"
      ) === "true"
    );

  const [sound, setSound] = useState(
    localStorage.getItem("sound") ===
      "true"
  );

  // apply dark mode
  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add(
        "dark"
      );

      localStorage.setItem(
        "theme",
        "dark"
      );

    } else {

      document.documentElement.classList.remove(
        "dark"
      );

      localStorage.setItem(
        "theme",
        "light"
      );
    }

  }, [darkMode]);

  // save theme color
  useEffect(() => {

    localStorage.setItem(
      "themeColor",
      themeColor
    );

  }, [themeColor]);

  // save font size
  useEffect(() => {

    localStorage.setItem(
      "fontSize",
      fontSize
    );

  }, [fontSize]);

  // save language
  useEffect(() => {

    localStorage.setItem(
      "language",
      language
    );

  }, [language]);

  // save notifications
  useEffect(() => {

    localStorage.setItem(
      "notifications",
      notifications
    );

  }, [notifications]);

  // save sound
  useEffect(() => {

    localStorage.setItem(
      "sound",
      sound
    );

  }, [sound]);

  // logout
  const handleLogout = () => {

    localStorage.removeItem(
      "isLoggedIn"
    );

    window.location.href = "/login";
  };

  // theme colors
  const colors = [
    "blue",
    "purple",
    "green",
    "red",
    "orange",
  ];

  return (

    <div className="min-h-screen p-2">

      {/* Heading */}
      <div className="mb-10">

        <h1 className="text-5xl font-bold dark:text-white">
          Advanced Settings ⚙
        </h1>

        <p className="text-gray-500 mt-3 text-lg">
          Personalize your expense tracker experience
        </p>

      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Profile */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-2xl border border-gray-200 dark:border-slate-700">

          <div className="flex items-center gap-4 mb-8">

            <div className="bg-blue-500 text-white p-4 rounded-2xl">

              <User size={28} />

            </div>

            <div>

              <h2 className="text-2xl font-bold dark:text-white">
                Profile Settings
              </h2>

              <p className="text-gray-500">
                Manage your profile details
              </p>

            </div>

          </div>

          <div className="space-y-5">

            <div>

              <label className="block mb-2 text-gray-500">
                Full Name
              </label>

              <input
                type="text"
                value={user?.name || ""}
                disabled
                className="w-full p-4 rounded-2xl border dark:bg-slate-700 dark:text-white"
              />

            </div>

            <div>

              <label className="block mb-2 text-gray-500">
                Email Address
              </label>

              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full p-4 rounded-2xl border dark:bg-slate-700 dark:text-white"
              />

            </div>

          </div>

        </div>

        {/* Theme */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-2xl border border-gray-200 dark:border-slate-700">

          <div className="flex items-center gap-4 mb-8">

            <div className="bg-purple-500 text-white p-4 rounded-2xl">

              <Palette size={28} />

            </div>

            <div>

              <h2 className="text-2xl font-bold dark:text-white">
                Theme Customization
              </h2>

              <p className="text-gray-500">
                Customize appearance and colors
              </p>

            </div>

          </div>

          {/* Dark Mode */}
          <div className="flex justify-between items-center bg-gray-100 dark:bg-slate-700 p-5 rounded-2xl mb-6">

            <div>

              <h3 className="font-bold dark:text-white">
                Dark Theme
              </h3>

              <p className="text-gray-500 text-sm">
                Enable modern dark interface
              </p>

            </div>

            <button
              onClick={() =>
                setDarkMode(!darkMode)
              }
              className={`w-16 h-8 rounded-full transition-all ${
                darkMode
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            >

              <div
                className={`bg-white w-6 h-6 rounded-full mt-1 transition-all ${
                  darkMode
                    ? "ml-9"
                    : "ml-1"
                }`}
              ></div>

            </button>

          </div>

          {/* Theme Colors */}
          <div>

            <h3 className="font-bold dark:text-white mb-4">
              Theme Colors
            </h3>

            <div className="flex gap-4">

              {
                colors.map((color) => (

                  <button
                    key={color}
                    onClick={() =>
                      setThemeColor(color)
                    }
                    className={`w-12 h-12 rounded-full border-4 ${
                      themeColor === color
                        ? "border-black dark:border-white"
                        : "border-transparent"
                    } bg-${color}-500`}
                  ></button>
                ))
              }

            </div>

          </div>

        </div>

        {/* Accessibility */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-2xl border border-gray-200 dark:border-slate-700">

          <div className="flex items-center gap-4 mb-8">

            <div className="bg-green-500 text-white p-4 rounded-2xl">

              <Eye size={28} />

            </div>

            <div>

              <h2 className="text-2xl font-bold dark:text-white">
                Accessibility
              </h2>

              <p className="text-gray-500">
                Improve usability and readability
              </p>

            </div>

          </div>

          {/* Font Size */}
          <div className="mb-6">

            <label className="block mb-3 font-semibold dark:text-white">
              Font Size
            </label>

            <select
              value={fontSize}
              onChange={(e) =>
                setFontSize(e.target.value)
              }
              className="w-full p-4 rounded-2xl border dark:bg-slate-700 dark:text-white"
            >

              <option value="small">
                Small
              </option>

              <option value="medium">
                Medium
              </option>

              <option value="large">
                Large
              </option>

            </select>

          </div>

          {/* Sound */}
          <div className="flex justify-between items-center bg-gray-100 dark:bg-slate-700 p-5 rounded-2xl">

            <div>

              <h3 className="font-bold dark:text-white">
                Sound Effects
              </h3>

              <p className="text-gray-500 text-sm">
                Enable system sounds
              </p>

            </div>

            <button
              onClick={() =>
                setSound(!sound)
              }
              className={`w-16 h-8 rounded-full transition-all ${
                sound
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            >

              <div
                className={`bg-white w-6 h-6 rounded-full mt-1 transition-all ${
                  sound
                    ? "ml-9"
                    : "ml-1"
                }`}
              ></div>

            </button>

          </div>

        </div>

        {/* Language & Notifications */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-2xl border border-gray-200 dark:border-slate-700">

          <div className="flex items-center gap-4 mb-8">

            <div className="bg-orange-500 text-white p-4 rounded-2xl">

              <Globe size={28} />

            </div>

            <div>

              <h2 className="text-2xl font-bold dark:text-white">
                Preferences
              </h2>

              <p className="text-gray-500">
                Language and notifications
              </p>

            </div>

          </div>

          {/* Language */}
          <div className="mb-6">

            <label className="block mb-3 font-semibold dark:text-white">
              Language
            </label>

            <select
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value)
              }
              className="w-full p-4 rounded-2xl border dark:bg-slate-700 dark:text-white"
            >

              <option>
                English
              </option>

              <option>
                Tamil
              </option>

              <option>
                Hindi
              </option>

            </select>

          </div>

          {/* Notifications */}
          <div className="flex justify-between items-center bg-gray-100 dark:bg-slate-700 p-5 rounded-2xl">

            <div>

              <h3 className="font-bold dark:text-white">
                Notifications
              </h3>

              <p className="text-gray-500 text-sm">
                Expense reminders and alerts
              </p>

            </div>

            <button
              onClick={() =>
                setNotifications(
                  !notifications
                )
              }
              className={`w-16 h-8 rounded-full transition-all ${
                notifications
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            >

              <div
                className={`bg-white w-6 h-6 rounded-full mt-1 transition-all ${
                  notifications
                    ? "ml-9"
                    : "ml-1"
                }`}
              ></div>

            </button>

          </div>

        </div>

      </div>

      {/* Security */}
      <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-2xl border border-gray-200 dark:border-slate-700 mt-10">

        <div className="flex items-center gap-4 mb-8">

          <div className="bg-red-500 text-white p-4 rounded-2xl">

            <Shield size={28} />

          </div>

          <div>

            <h2 className="text-2xl font-bold dark:text-white">
              Security
            </h2>

            <p className="text-gray-500">
              Logout and account protection
            </p>

          </div>

        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all hover:scale-105"
        >

          <LogOut size={22} />

          Logout

        </button>

      </div>

    </div>
  );
};

export default Settings;