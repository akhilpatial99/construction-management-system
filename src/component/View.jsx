import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function View() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [newOrder, setNewOrder] = useState({
    category: "",
    quantity: 0,
    price: 0,
  });

  // Fetch customer details
  const fetchCustomer = () => {
    setLoading(true);
    axios
      .get(`http://localhost:5000/customers/${id}`)
      .then((res) => {
        setCustomer(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching customer:", err);
        setError("Failed to load customer details.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCustomer();
  }, [id]);

  if (loading) return <p className="text-center py-6">Loading...</p>;
  if (error) return <p className="text-red-500 text-center py-6">{error}</p>;
  if (!customer) return <p className="text-center py-6">No data found</p>;

  const totalAmount =
    customer.orders?.reduce((sum, order) => sum + order.quantity * order.price, 0) || 0;

  // Edit order
  const handleEditOrder = (order, index) => {
    setNewOrder(order);
    setEditIndex(index);
    setIsEditing(true);
    setShowModal(true);
  };

  // Delete order
  const handleDeleteOrder = (index) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;

    axios
      .delete(`http://localhost:5000/customers/${id}/order/${index}`)
      .then((res) => {
        console.log("Order deleted:", res.data);
        toast.success("Order deleted successfully");
        fetchCustomer();
      })
      .catch((err) => {
        console.error("Error deleting order:", err);
        toast.error("Failed to delete order.");
      });
  };

  // Save order (Add/Edit)
  const handleSaveOrder = () => {
    if (!newOrder.category || newOrder.quantity <= 0 || newOrder.price <= 0) {
      toast.error("Please fill all fields correctly!");
      return;
    }

    if (isSaving) return;
    setIsSaving(true);

    console.log(isEditing ? "Updating order:" : "Adding order:", newOrder);

    const apiCall = isEditing
      ? axios.put(`http://localhost:5000/customers/${id}/order/${editIndex}`, newOrder)
      : axios.post(`http://localhost:5000/customers/${id}/order`, newOrder);

    apiCall
      .then((res) => {
        console.log("Order saved:", res.data);
        toast.success(isEditing ? "Order updated!" : "Order added!");
        setShowModal(false);
        setNewOrder({ category: "", quantity: 0, price: 0 });
        setIsEditing(false);
        setEditIndex(null);
        fetchCustomer();
      })
      .catch((err) => {
        console.error("Error saving order:", err);
        toast.error("Failed to save order.");
      })
      .finally(() => setIsSaving(false));
  };

  return (
    <div className="ml-0 sm:ml-64 p-4 sm:p-6 bg-[#f9fafb] min-h-screen">
      {/* Profile Section */}
      <div className="bg-white shadow-lg rounded-xl p-4 sm:p-6 mb-8 flex flex-col sm:flex-row items-center sm:items-start sm:space-x-6">
        <img
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
            customer.name
          )}&background=random&color=fff&size=128`}
          alt="Profile"
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-blue-500 shadow-md mb-4 sm:mb-0"
        />
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
            Customer Profile
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
            <p>
              <span className="font-semibold">Name:</span> {customer.name}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {customer.email}
            </p>
            <p>
              <span className="font-semibold">Phone:</span> {customer.phone}
            </p>
            <p>
              <span className="font-semibold">Address:</span> {customer.address}
            </p>
          </div>
        </div>
      </div>

      {/* Orders Section */}
      <div className="bg-white shadow-lg rounded-xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center sm:text-left">
            Order History
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              onClick={() => navigate("/order")}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 w-full sm:w-auto"
            >
              Back
            </button>
            <button
              onClick={() => {
                setNewOrder({ category: "", quantity: 0, price: 0 });
                setIsEditing(false);
                setShowModal(true);
              }}
              className="px-4 py-2 bg-amber-500 text-white rounded hover:bg-amber-600 w-full sm:w-auto"
            >
              Add Order
            </button>
          </div>
        </div>

        {customer.orders && customer.orders.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full border border-gray-200 rounded-lg overflow-hidden min-w-[600px]">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="border px-4 py-2 text-center">Category</th>
                    <th className="border px-4 py-2 text-center">Quantity</th>
                    <th className="border px-4 py-2 text-center">Price</th>
                    <th className="border px-4 py-2 text-center">Total</th>
                    <th className="border px-2 py-2 text-center">Action</th>
                    <th className="border px-2 py-2 text-center">Date & Time</th>
                  </tr>
                </thead>
                <tbody>
                  {customer.orders.map((order, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition duration-200">
                      <td className="border px-4 py-2">{order.category}</td>
                      <td className="border px-4 py-2 text-center">{order.quantity}</td>
                      <td className="border px-4 py-2 text-center">₹{order.price}</td>
                      <td className="border px-4 py-2 text-center">
                        ₹{order.quantity * order.price}
                      </td>
                      <td className="border px-4 py-2 text-center flex gap-2 justify-center">
                        <button
                          onClick={() => handleEditOrder(order, index)}
                          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteOrder(index)}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </td>
                      <td className="border px-4 py-2 text-center">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-right font-bold text-lg sm:text-xl text-blue-800">
              Grand Total: ₹{totalAmount}
            </div>
          </>
        ) : (
          <p className="text-gray-500 italic text-center">No orders found</p>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#7a7771]/50 z-50 px-2">
          <div className="bg-[#ddd0d0] rounded-lg shadow-lg w-full max-w-md sm:max-w-2xl p-4 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 text-black text-center sm:text-left">
              {isEditing ? "Edit Order" : "Add New Order"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <div className="flex flex-col">
                <label className="text-sm font-semibold mb-1">Category</label>
                <select
                  value={newOrder.category}
                  onChange={(e) =>
                    setNewOrder({ ...newOrder, category: e.target.value })
                  }
                  className="border p-2 rounded"
                >
                  <option value="">-- Select Category --</option>
                  <option value="Sand">Sand</option>
                  <option value="Cement">Cement</option>
                  <option value="Bricks">Bricks</option>
                  <option value="Steel">Steel</option>
                  <option value="Truck">Truck</option>
                </select>
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-semibold mb-1">Quantity</label>
                <input
                  type="number"
                  placeholder="Enter quantity"
                  value={newOrder.quantity}
                  onChange={(e) =>
                    setNewOrder({ ...newOrder, quantity: Number(e.target.value) })
                  }
                  className="border p-2 rounded"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-semibold mb-1">Price</label>
                <input
                  type="number"
                  placeholder="Enter price"
                  value={newOrder.price}
                  onChange={(e) =>
                    setNewOrder({ ...newOrder, price: Number(e.target.value) })
                  }
                  className="border p-2 rounded"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3">
              <button
                onClick={() => {
                  setShowModal(false);
                  setIsEditing(false);
                  setEditIndex(null);
                }}
                disabled={isSaving}
                className="px-4 py-2 bg-red-500 rounded hover:bg-red-600 disabled:opacity-50 text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveOrder}
                disabled={isSaving}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
              >
                {isSaving ? "Saving..." : isEditing ? "Update Order" : "Save Order"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default View;