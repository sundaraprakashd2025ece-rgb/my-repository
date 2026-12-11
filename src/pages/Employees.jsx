
import React, { useState } from "react";

const initialEmployees = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@gmail.com",
    role: "Frontend Developer",
    department: "Development",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    role: "UI/UX Designer",
    department: "Design",
    status: "Active",
  },
  {
    id: 3,
    name: "Rahul Kumar",
    email: "rahul@gmail.com",
    role: "Backend Developer",
    department: "Development",
    status: "On Leave",
  },
  {
    id: 4,
    name: "Sneha",
    email: "sneha@gmail.com",
    role: "HR Manager",
    department: "Human Resources",
    status: "Active",
  },
  {
    id: 5,
    name: "Vijay",
    email: "vijay@gmail.com",
    role: "Accountant",
    department: "Finance",
    status: "Inactive",
  },
];

function Employees() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase()) ||
      employee.role.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" || employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((employee) => employee.id !== id));
  };

  const total = employees.length;
  const active = employees.filter((e) => e.status === "Active").length;
  const onLeave = employees.filter((e) => e.status === "On Leave").length;
  const inactive = employees.filter((e) => e.status === "Inactive").length;

  const stats = [
    { label: "Total Employees", value: total, icon: "♙" },
    { label: "Active Employees", value: active, icon: "✓" },
    { label: "On Leave", value: onLeave, icon: "◷" },
    { label: "Inactive", value: inactive, icon: "⊖" },
  ];

  return (
    <main className="flex-1 min-w-0 p-4 md:p-8 bg-gray-50">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Employees
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage employee information and departments.
          </p>
        </div>

        <button
          onClick={() => alert("Add Employee feature coming next!")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg text-sm font-semibold shadow-sm transition"
        >
          + Add Employee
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

      {/* Employee Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">

        <div className="p-5 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                All Employees
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                View and manage your organization employees.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Search employees..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
              />

              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Departments</option>
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Finance">Finance</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="hover:bg-gray-50 transition">

                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-800 whitespace-nowrap">
                      {employee.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {employee.email}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {employee.role}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {employee.department}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        employee.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : employee.status === "On Leave"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {employee.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => alert(`Edit ${employee.name} - coming next!`)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-semibold mr-4"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteEmployee(employee.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-semibold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-gray-500">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 text-sm text-gray-500">
          Showing {filteredEmployees.length} of {employees.length} employees
        </div>
      </div>
    </main>
  );
}

export default Employees;
