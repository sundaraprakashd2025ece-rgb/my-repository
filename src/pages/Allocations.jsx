
import React, { useState } from "react";

const initialAllocations = [
  {
    id: 1,
    employee: "Arun Kumar",
    resource: "Dell Latitude 5420",
    category: "Laptop",
    department: "Development",
    date: "2026-11-20",
    status: "Active",
  },
  {
    id: 2,
    employee: "Priya Sharma",
    resource: "MacBook Pro M2",
    category: "Laptop",
    department: "Design",
    date: "2026-11-21",
    status: "Active",
  },
  {
    id: 3,
    employee: "Rahul Kumar",
    resource: "Samsung Monitor",
    category: "Monitor",
    department: "Development",
    date: "2026-11-22",
    status: "Pending",
  },
  {
    id: 4,
    employee: "Sneha",
    resource: "HP LaserJet Pro",
    category: "Printer",
    department: "Human Resources",
    date: "2026-11-15",
    status: "Returned",
  },
  {
    id: 5,
    employee: "Vijay",
    resource: "Logitech Keyboard",
    category: "Accessories",
    department: "Finance",
    date: "2026-11-23",
    status: "Active",
  },
];

function Allocations() {
  const [allocations, setAllocations] = useState(initialAllocations);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredAllocations = allocations.filter((allocation) => {
    const matchesSearch =
      allocation.employee.toLowerCase().includes(search.toLowerCase()) ||
      allocation.resource.toLowerCase().includes(search.toLowerCase()) ||
      allocation.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || allocation.status === filter;

    return matchesSearch && matchesFilter;
  });

  const removeAllocation = (id) => {
    setAllocations(
      allocations.filter((allocation) => allocation.id !== id)
    );
  };

  const total = allocations.length;
  const active = allocations.filter((a) => a.status === "Active").length;
  const pending = allocations.filter((a) => a.status === "Pending").length;
  const returned = allocations.filter((a) => a.status === "Returned").length;

  const stats = [
    { label: "Total Allocations", value: total, icon: "▦" },
    { label: "Active Allocations", value: active, icon: "✓" },
    { label: "Pending", value: pending, icon: "◷" },
    { label: "Returned", value: returned, icon: "↩" },
  ];

  return (
    <main className="flex-1 min-w-0 p-4 md:p-8 bg-gray-50">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Allocations
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Track and manage employee resource allocations.
          </p>
        </div>

        <button
          onClick={() => alert("New Allocation feature coming next!")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg text-sm font-semibold shadow-sm transition"
        >
          + New Allocation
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
          </div>
        ))}
      </div>

      {/* Allocation Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">

        <div className="p-5 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                All Allocations
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Monitor assigned resources and their status.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Search allocations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Returned">Returned</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Resource</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Allocation Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredAllocations.map((allocation) => (
                <tr key={allocation.id} className="hover:bg-gray-50 transition">

                  <td className="px-6 py-4 font-semibold text-slate-800 whitespace-nowrap">
                    {allocation.employee}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {allocation.resource}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {allocation.category}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {allocation.department}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {allocation.date}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        allocation.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : allocation.status === "Pending"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {allocation.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => alert(
                        `${allocation.employee} - ${allocation.resource}`
                      )}
                      className="text-blue-600 hover:text-blue-800 text-sm font-semibold mr-4"
                    >
                      View
                    </button>

                    <button
                      onClick={() => removeAllocation(allocation.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-semibold"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAllocations.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-10 text-gray-500">
                    No allocations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 text-sm text-gray-500">
          Showing {filteredAllocations.length} of {allocations.length} allocations
        </div>
      </div>
    </main>
  );
}

export default Allocations;
