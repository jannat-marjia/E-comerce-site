import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Search, Heart, ShoppingCart } from "lucide-react";

export default function Navbar({ search, setSearch }) {
  const cartItems = useSelector((state) => state.cart.items);

  // Total Cart Quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Logged In User
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    window.location.reload();
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-3xl font-bold text-orange-500">
            NovaMart
          </h1>
        </Link>

        {/* Search */}
        <div className="flex w-[45%]">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 px-4 py-2 rounded-l-lg"
          />

          <button className="bg-orange-500 px-5 text-white rounded-r-lg">
            <Search size={20} />
          </button>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6">

          {/* Wishlist */}
          <Heart className="cursor-pointer hover:text-red-500" />

          {/* Cart */}
          <Link to="/cart" className="relative">
            <ShoppingCart className="cursor-pointer hover:text-orange-500" />

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {userInfo ? (
            <>
              {/* My Orders */}
              <Link
                to="/myorders"
                className="font-medium hover:text-orange-500"
              >
                My Orders
              </Link>

              {/* User Name */}
              <span className="font-semibold text-orange-500">
                {userInfo.name}
              </span>

              {/* Logout */}
              <button
                onClick={logoutHandler}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link
                to="/login"
                className="font-medium hover:text-orange-500"
              >
                Login
              </Link>

              {/* Register */}
              <Link
                to="/register"
                className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
              >
                Register
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}