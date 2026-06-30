import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/cartSlice";

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Total Price Calculate
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-lg text-gray-600">
          Your cart is empty
        </p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white shadow rounded-lg p-4"
              >
                <h3 className="text-xl font-semibold">
                  {item.name}
                </h3>

                <p className="text-orange-500 font-bold mt-2">
                  Price: ৳ {item.price}
                </p>

                {/* Quantity */}
                <div className="flex items-center gap-3 my-4">
                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                    className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
                  >
                    -
                  </button>

                  <span className="font-bold text-lg">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                    className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
                  >
                    +
                  </button>
                </div>

                <p className="font-semibold">
                  Subtotal: ৳ {item.price * item.quantity}
                </p>

                <button
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                  className="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
        
<div className="mt-8 bg-gray-100 p-6 rounded-lg shadow">
  <h2 className="text-2xl font-bold">
    Total: ৳ {totalPrice}
  </h2>

  <Link to="/checkout">
    <button className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold">
      Checkout
    </button>
  </Link>
</div>
        </>
      )}
    </div>
  );
}