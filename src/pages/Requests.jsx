
import React, { useState } from "react";

const initialRequests = [
  {
    id: 1,
    employee: "Arun Kumar",
    resource: "Dell Latitude 5420",
    category: "Laptop",
    date: "2026-11-24",
    reason: "New project requirement",
    status: "Pending",
  },
  {
    id: 2,
    employee: "Priya Sharma",
    resource: "MacBook Pro M2",
    category: "Laptop",
    date: "2026-11-23",
    reason: "Design team requirement",
    status: "Approved",
  },
  {
    id: 3,
    employee: "Rahul Kumar",
    resource: "Samsung Monitor",
    category: "Monitor",
    date: "2026-11-22",
    reason: "Additional monitor needed",
    status: "Rejected",
  },
  {
    id: 4,
    employee: "Sneha",
    resource: "HP LaserJet Pro",
    category: "Printer",
    date: "2026-11-25",
    reason: "Department printing needs",
    status: "Pending",
  },
  {
    id: 5,
    employee: "Vijay",
    resource: "Logitech Keyboard",
    category: "Accessories",
    date: "2026-11-26",
    reason: "Replacement request",
    status: "Pending",
  },
];

function Requests() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const updateStatus = (id, newStatus) => {
    setRequests((previousRequests) =>
      previousRequests.map((request) =>
        request.id === id
          ? { ...request, status: newStatus }
          : request
      )
    );
  };

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.employee.toLowerCase().includes(search.toLowerCase()) ||
      request.resource.toLowerCase().includes(search.toLowerCase()) ||
      request.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || request.status === filter;

    return matchesSearch && matchesFilter;
  });

  const total = requests.length;
  const pending = requests.filter((r) => r.status === "Pending").length;
  const approved = requests.filter((r) => r.status === "Approved").length;
  const rejected = requests.filter((r) => r.status === "Rejected").length;

  const stats = [
    { label: "Total Requests", value: total, icon: "▦" },
    { label: "Pending Requests", value: pending, icon: "◷" },
    { label: "Approved Requests", value: approved, icon: "✓" },
    { label: "Rejected Requests", value: rejected, icon: "✕" },
  ];

  return (
    <main className="flex-1 min-w-0 p-4 md:p-8 bg-gray-50">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Requests
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Review and manage employee resource requests.
          </p>
        </div>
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

      {/* Requests Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">

        <div className="p-5 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                All Requests
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Review employee requests and update their status.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Search requests..."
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
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Requested Resource</th>
                <th className="px-6 py-4">Reason</th>
                <th className="px-6 py-4">Request Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredRequests.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50 transition">

                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-800 whitespace-nowrap">
                      {request.employee}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {request.category}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {request.resource}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {request.reason}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {request.date}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        request.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : request.status === "Pending"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {request.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    {request.status === "Pending" ? (
                      <>
                        <button
                          onClick={() => updateStatus(request.id, "Approved")}
                          className="text-green-600 hover:text-green-800 text-sm font-semibold mr-4"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => updateStatus(request.id, "Rejected")}
                          className="text-red-500 hover:text-red-700 text-sm font-semibold"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <span className="text-gray-400 text-sm">
                        No actions
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-gray-500">
                    No requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 text-sm text-gray-500">
          Showing {filteredRequests.length} of {requests.length} requests
        </div>
      </div>
    </main>
  );
}

export default Requests;
