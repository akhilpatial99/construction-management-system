import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Orders() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const navigate = useNavigate();

  // View customer
  const LoadView = (id) => {
    navigate(`/view/${id}`);
  };

  // Delete customer
  const LoadDelete = (id) => {
    if (window.confirm("Do you want to delete this customer?")) {
      axios
        .delete(`http://localhost:5000/customers/${id}`)
        .then(() => {
          toast.success("Customer deleted");
          setUsers((prev) => prev.filter((user) => user._id !== id));
          setFilteredUsers((prev) => prev.filter((user) => user._id !== id));
        })
        .catch((err) => {
          console.error("Error deleting customer:", err);
          toast.error("Failed to delete customer");
        });
    }
  };

  // Fetch customers
  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5000/customers")
      .then((res) => {
        if (Array.isArray(res.data)) {
          setUsers(res.data);
          setFilteredUsers(res.data);
        } else {
          console.error("Unexpected API response:", res.data);
          setError("Unexpected API response");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setError("Failed to load customers.");
        setLoading(false);
      });
  }, []);

  // Search customers
  const handleSearch = (e) => {
    const searchText = e.target.value.toLowerCase();
    setQuery(searchText);

    if (!searchText.trim()) {
      setFilteredUsers(users);
    } else {
      const result = users.filter((user) =>
        [user.name, user.address].some((field) =>
          String(field || "").toLowerCase().includes(searchText)
        ) ||
        (user.orders?.some((order) =>
          String(order.category || "").toLowerCase().includes(searchText)
        ))
      );
      setFilteredUsers(result);
    }
  };

  return (
    <div className="p-4 sm:p-6 bg-[#fff8f8] flex flex-col items-center lg:ml-64">
      <h1 className="text-xl sm:text-2xl font-bold mb-6 text-center lg:text-3xl lg:font-serif">
        List of Customers
      </h1>

      <div className="w-full max-w-6xl rounded bg-white border shadow p-4 sm:p-6">
        {loading ? (
          <div className="flex justify-center items-center py-10">
            <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <p className="text-red-500 text-center">{error}</p>
        ) : (
          <div>
            {/* Search & Title */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <h2 className="text-lg sm:text-xl font-semibold lg:text-2xl lg:font-serif">
                Customer List
              </h2>
              <input
                type="text"
                value={query}
                placeholder="Search by name, address"
                className="border bg-white px-3 py-2 rounded-md w-full sm:w-64"
                onChange={handleSearch}
              />
            </div>

            <div className="overflow-x-scroll">
              <table className="min-w-full border border-gray-300 text-sm sm:text-base">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border px-4 py-2">Name</th>
                    <th className="border px-4 py-2">Phone</th>
                    <th className="border px-4 py-2">Address</th>
                    <th className="border px-4 py-2">Email</th>
                    <th className="border px-6 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                      <tr key={user._id}>
                        <td className="border px-4 py-2">{user.name}</td>
                        <td className="border px-4 py-2">{user.phone}</td>
                        <td className="border px-4 py-2">{user.address}</td>
                        <td className="border px-4 py-2">{user.email}</td>
                        <td className="border px-4 py-2 w-40">
                          <div className="flex justify-center space-x-2">
                            <button
                              onClick={() => LoadView(user._id)}
                              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                            >
                              View
                            </button>
                            <button
                              onClick={() => LoadDelete(user._id)}
                              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center text-gray-500 py-4">
                        No customers found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;