import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Checkout from "./pages/Checkout";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import Categories from "./components/Categories";
import ProductGrid from "./components/ProductGrid";
import FlashSale from "./components/FlashSale";
import MyOrders from "./pages/MyOrders";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";

function HomePage({ search }) {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <HeroBanner />
      <FlashSale />
      <Categories />
      <ProductGrid search={search} />
    </div>
  );
}

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
      />

      <Routes>
        <Route
          path="/"
          element={<HomePage search={search} />}
        />
     <Route
  path="/checkout"
  element={<Checkout />}
/>
<Route
  path="/myorders"
  element={<MyOrders />}
/>
<Route
  path="/admin"
  element={<AdminDashboard />}
/>
        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />
      </Routes>
    </>
  );
}

export default App;