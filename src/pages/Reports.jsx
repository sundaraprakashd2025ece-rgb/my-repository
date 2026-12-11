
import React from "react";

const departmentData = [
  { name: "Development", allocated: 85, total: 100 },
  { name: "Design", allocated: 65, total: 100 },
  { name: "Human Resources", allocated: 45, total: 100 },
  { name: "Finance", allocated: 55, total: 100 },
];

const recentActivities = [
  {
    title: "New laptop allocated",
    description: "Dell Latitude assigned to Arun Kumar",
    date: "Today",
    status: "Completed",
  },
  {
    title: "Resource request approved",
    description: "MacBook Pro request approved for Priya",
    date: "Yesterday",
    status: "Approved",
  },
  {
    title: "Monitor returned",
    description: "Samsung Monitor returned by Rahul",
    date: "Nov 24, 2026",
    status: "Returned",
  },
  {
    title: "New resource registered",
    description: "Logitech Keyboard added to inventory",
    date: "Nov 23, 2026",
    status: "Completed",
  },
];

function Reports() {
  const stats = [
    {
      label: "Total Resources",
      value: "1,248",
      change: "+12.5%",
      icon: "▦",
    },
    {
      label: "Resource Utilization",
      value: "68%",
      change: "+5.2%",
      icon: "↗",
    },
    {
      label: "Total Employees",
      value: "156",
      change: "+8.4%",
      icon: "♙",
    },
    {
      label: "Pending Requests",
      value: "24",
      change: "-3.1%",
      icon: "◷",
    },
  ];

  return (
    <main className="flex-1 min-w-0 p-4 md:p-8 bg-gray-50">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Reports & Analytics
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Monitor resource usage and organizational performance.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg text-sm font-semibold shadow-sm transition print:hidden"
        >
          ↓ Export Report
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500 font-medium">
                {stat.label}
              </p>

              <span className="text-xl text-blue-600 bg-blue-50 w-10 h-10 flex items-center justify-center rounded-lg">
                {stat.icon}
              </span>
            </div>

            <h3 className="text-3xl font-bold text-slate-800 mt-3">
              {stat.value}
            </h3>

            <p className="text-xs text-green-600 font-semibold mt-2">
              {stat.change} from last month
            </p>
          </div>
        ))}
      </div>

      {/* Utilization and Status */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

        {/* Resource Utilization */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800">
            Resource Utilization
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Overall resource allocation percentage.
          </p>

          <div className="flex items-center justify-center py-8">
            <div
              className="relative w-44 h-44 rounded-full flex items-center justify-center"
              style={{
                background: "conic-gradient(#2563eb 0% 68%, #e5e7eb 68% 100%)",
              }}
            >
              <div className="w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-800">
                  68%
                </span>
                <span className="text-xs text-gray-500">
                  Utilized
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-600"></span>
              Allocated
            </div>

            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-gray-200"></span>
              Available
            </div>
          </div>
        </div>

        {/* Resource Status */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800">
            Resource Status
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Distribution of organizational resources.
          </p>

          <div className="space-y-7 mt-8">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Available</span>
                <span className="font-semibold text-slate-800">856 (68%)</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: "68%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Allocated</span>
                <span className="font-semibold text-slate-800">312 (25%)</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: "25%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Maintenance</span>
                <span className="font-semibold text-slate-800">80 (7%)</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 rounded-full" style={{ width: "7%" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Department Performance */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-8">
        <h3 className="text-lg font-bold text-slate-800">
          Department-wise Resource Utilization
        </h3>

        <p className="text-sm text-gray-500 mt-1 mb-7">
          Resource allocation across different departments.
        </p>

        <div className="space-y-6">
          {departmentData.map((department) => (
            <div key={department.name}>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">
                  {department.name}
                </span>

                <span className="text-sm font-semibold text-slate-800">
                  {department.allocated}%
                </span>
              </div>

              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all"
                  style={{
                    width: `${department.allocated}%`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-5 border-b border-gray-200">
          <h3 className="text-lg font-bold text-slate-800">
            Recent Activities
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Latest resource management activities.
          </p>
        </div>

        <div className="divide-y divide-gray-100">
          {recentActivities.map((activity, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-5 hover:bg-gray-50 transition"
            >
              <div>
                <p className="font-semibold text-slate-800 text-sm">
                  {activity.title}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {activity.description}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs text-gray-500">
                  {activity.date}
                </span>

                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                  {activity.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </main>
  );
}

export default Reports;
