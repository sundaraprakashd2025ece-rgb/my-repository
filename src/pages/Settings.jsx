
import React, { useState } from "react";

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@gmail.com",
    role: "System Administrator",
    department: "Administration",
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    timezone: "Asia/Kolkata",
    theme: "Light",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    resourceAlerts: true,
    requestUpdates: true,
    employeeUpdates: false,
  });

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handlePreferenceChange = (e) => {
    setPreferences({
      ...preferences,
      [e.target.name]: e.target.value,
    });
  };

  const handleNotificationChange = (e) => {
    setNotifications({
      ...notifications,
      [e.target.name]: e.target.checked,
    });
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <main className="flex-1 min-w-0 p-4 md:p-8 bg-gray-50">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Settings
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your account and application preferences
          </p>
        </div>

        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
        >
          Save Changes
        </button>
      </div>

      <div className="max-w-5xl space-y-6">

        {/* Profile Settings */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 md:p-7 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800">
              Profile Settings
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Update your personal account information
            </p>
          </div>

          <div className="flex items-center gap-4 mb-7">
            <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl font-bold">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">
                {profile.name}
              </h3>
              <p className="text-sm text-gray-500">
                {profile.role}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role
              </label>
              <input
                type="text"
                value={profile.role}
                disabled
                className="w-full border border-gray-200 bg-gray-100 text-gray-500 rounded-lg px-4 py-2.5"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department
              </label>
              <input
                type="text"
                name="department"
                value={profile.department}
                onChange={handleProfileChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </section>

        {/* General Preferences */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 md:p-7 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800">
              General Preferences
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Customize your application experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Language
              </label>
              <select
                name="language"
                value={preferences.language}
                onChange={handlePreferenceChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>English</option>
                <option>Tamil</option>
                <option>Hindi</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time Zone
              </label>
              <select
                name="timezone"
                value={preferences.timezone}
                onChange={handlePreferenceChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Asia/Kolkata">
                  India Standard Time (IST)
                </option>
                <option value="America/New_York">
                  Eastern Time (ET)
                </option>
                <option value="Europe/London">
                  Greenwich Mean Time (GMT)
                </option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Theme
              </label>
              <select
                name="theme"
                value={preferences.theme}
                onChange={handlePreferenceChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Light</option>
                <option>Dark</option>
                <option>System Default</option>
              </select>
            </div>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 md:p-7 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800">
              Notification Settings
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Choose which notifications you want to receive
            </p>
          </div>

          <div className="space-y-5">
            {[
              {
                name: "email",
                title: "Email Notifications",
                description: "Receive important updates through email",
              },
              {
                name: "resourceAlerts",
                title: "Resource Alerts",
                description: "Get notified about resource availability",
              },
              {
                name: "requestUpdates",
                title: "Request Updates",
                description: "Receive updates when requests are approved or rejected",
              },
              {
                name: "employeeUpdates",
                title: "Employee Updates",
                description: "Get notifications about employee changes",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-sm font-medium text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {item.description}
                  </p>
                </div>

                <input
                  type="checkbox"
                  name={item.name}
                  checked={notifications[item.name]}
                  onChange={handleNotificationChange}
                  className="w-5 h-5 accent-blue-600 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Security Settings */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 md:p-7 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800">
              Security Settings
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage your account security
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-medium text-gray-800">
                Password
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Keep your account secure with a strong password
              </p>
            </div>

            <button
              onClick={() =>
                alert("Password change will be available after backend integration.")
              }
              className="border border-gray-300 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition"
            >
              Change Password
            </button>
          </div>
        </section>

        {/* Bottom Save Button */}
        <div className="flex justify-end pb-6">
          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition"
          >
            Save Changes
          </button>
        </div>

      </div>
    </main>
  );
};

export default Settings;
