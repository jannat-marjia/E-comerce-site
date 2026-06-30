import { useEffect, useState } from "react";
import axios from "axios";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userInfo = JSON.parse(
          localStorage.getItem("userInfo")
        );

        const { data } = await axios.get(
          "http://127.0.0.1:5000/api/orders/myorders",
          {
            headers: {
              Authorization: `Bearer ${userInfo.token}`,
            },
          }
        );

        setOrders(data);
      } catch (error) {
        console.log(error);
        alert("Failed to load orders");
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <p>No Orders Found</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="bg-white shadow-lg rounded-xl p-6 mb-6"
          >
            <h2 className="font-bold text-lg">
              Order ID: {order._id}
            </h2>

            <p className="text-gray-500">
              {new Date(order.createdAt).toLocaleDateString()}
            </p>

            <div className="mt-4">
              {order.orderItems.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between border-b py-2"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <span>
                    ৳ {item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-between font-bold text-xl">
              <span>Total</span>

              <span>
                ৳ {order.totalPrice}
              </span>
            </div>

            <div className="mt-3">
              <span
                className={`px-3 py-1 rounded text-white ${
                  order.isPaid
                    ? "bg-green-600"
                    : "bg-red-500"
                }`}
              >
                {order.isPaid
                  ? "Paid"
                  : "Pending"}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}