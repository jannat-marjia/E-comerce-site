import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Checkout() {
  const cartItems = useSelector((state) => state.cart.items);
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));

      if (!userInfo) {
        alert("Please login first!");
        navigate("/login");
        return;
      }

      const { data } = await axios.post(
        "http://127.0.0.1:5000/api/orders",
        {
          orderItems: cartItems,
          shippingAddress: shipping,
          totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      alert("🎉 Order Placed Successfully!");

      console.log(data);

      navigate("/");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message || "Order Failed"
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Shipping Form */}
        <form
          onSubmit={submitHandler}
          className="bg-white shadow-lg rounded-xl p-6 space-y-4"
        >
          <h2 className="text-2xl font-bold mb-4">
            Shipping Address
          </h2>

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3 rounded-lg"
            value={shipping.fullName}
            onChange={(e) =>
              setShipping({
                ...shipping,
                fullName: e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="w-full border p-3 rounded-lg"
            value={shipping.phone}
            onChange={(e) =>
              setShipping({
                ...shipping,
                phone: e.target.value,
              })
            }
            required
          />

          <textarea
            placeholder="Full Address"
            rows="3"
            className="w-full border p-3 rounded-lg"
            value={shipping.address}
            onChange={(e) =>
              setShipping({
                ...shipping,
                address: e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            placeholder="City"
            className="w-full border p-3 rounded-lg"
            value={shipping.city}
            onChange={(e) =>
              setShipping({
                ...shipping,
                city: e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Postal Code"
            className="w-full border p-3 rounded-lg"
            value={shipping.postalCode}
            onChange={(e) =>
              setShipping({
                ...shipping,
                postalCode: e.target.value,
              })
            }
            required
          />

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg"
          >
            Place Order
          </button>
        </form>

        {/* Order Summary */}
        <div className="bg-gray-100 shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-4">
            Order Summary
          </h2>

          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between border-b py-2"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ৳ {item.price * item.quantity}
                </span>
              </div>
            ))
          )}

          <div className="mt-6 text-2xl font-bold flex justify-between">
            <span>Total</span>
            <span>৳ {totalPrice}</span>
          </div>
        </div>

      </div>
    </div>
  );
}