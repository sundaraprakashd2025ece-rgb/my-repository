
import React, { useState } from "react";

const initialResources = [
  {
    id: 1,
    name: "Dell Latitude 5420",
    category: "Laptop",
    assignedTo: "Arun Kumar",
    department: "Development",
    status: "Available",
  },
  {
    id: 2,
    name: "MacBook Pro M2",
    category: "Laptop",
    assignedTo: "Priya Sharma",
    department: "Design",
    status: "Allocated",
  },
  {
    id: 3,
    name: "HP LaserJet Pro",
    category: "Printer",
    assignedTo: "Not Assigned",
    department: "Administration",
    status: "Available",
  },
  {
    id: 4,
    name: "Samsung Monitor",
    category: "Monitor",
    assignedTo: "Rahul",
    department: "Development",
    status: "Maintenance",
  },
  {
    id: 5,
    name: "Logitech Keyboard",
    category: "Accessories",
    assignedTo: "Not Assigned",
    department: "IT",
    status: "Available",
  },
];

function Resources() {
  const [resources, setResources] = useState(initialResources);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.name.toLowerCase().includes(search.toLowerCase()) ||
      resource.category.toLowerCase().includes(search.toLowerCase()) ||
      resource.assignedTo.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || resource.status === filter;

    return matchesSearch && matchesFilter;
  });

  const deleteResource = (id) => {
    setResources(resources.filter((resource) => resource.id !== id));
  };

  const total = resources.length;
  const available = resources.filter((r) => r.status === "Available").length;
  const allocated = resources.filter((r) => r.status === "Allocated").length;
  const maintenance = resources.filter((r) => r.status === "Maintenance").length;

  const stats = [
    { label: "Total Resources", value: total, icon: "▦", color: "blue" },
    { label: "Available", value: available, icon: "✓", color: "green" },
    { label: "Allocated", value: allocated, icon: "↗", color: "purple" },
    { label: "Maintenance", value: maintenance, icon: "⚙", color: "orange" },
  ];

  return (
    <main className="flex-1 min-w-0 p-4 md:p-8 bg-gray-50">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Resources
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage and monitor all organizational resources.
          </p>
        </div>

        <button
          onClick={() => alert("Add Resource feature coming next!")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg text-sm font-semibold shadow-sm transition"
        >
          + Add Resource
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

      {/* Resource Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">

        <div className="p-5 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                All Resources
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                View and manage your resource inventory.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
             <input
  type="text"
  placeholder="Search resources..."
  value={search}
  onChange={(e) => {
    console.log("Typed:", e.target.value);
    setSearch(e.target.value);
  }}
  className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
/>

<p className="text-sm text-red-500">
  Search value: {search}
</p>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Status</option>
                <option value="Available">Available</option>
                <option value="Allocated">Allocated</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Resource Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Assigned To</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredResources.map((resource) => (
                <tr key={resource.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-semibold text-slate-800 whitespace-nowrap">
                    {resource.name}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {resource.category}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {resource.assignedTo}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {resource.department}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        resource.status === "Available"
                          ? "bg-green-100 text-green-700"
                          : resource.status === "Allocated"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {resource.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => alert(`Edit ${resource.name} - coming next!`)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-semibold mr-4"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteResource(resource.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-semibold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredResources.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-gray-500">
                    No resources found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 text-sm text-gray-500">
          Showing {filteredResources.length} of {resources.length} resources
        </div>
      </div>
    </main>
  );
}

export default Resources;
