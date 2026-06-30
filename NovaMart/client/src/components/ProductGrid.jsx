import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";

export default function ProductGrid({ search }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/api/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error(err);
        alert("Backend Connection Failed");
      });
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );
  console.log("Search =", search);
  console.log("Products =", products);
  console.log("Filtered =", filteredProducts);
  return (
    <section className="my-12">
      <h2 className="text-3xl font-bold mb-6">
        Featured Products
      </h2>

      <p className="mb-4">
        {filteredProducts.length} products found
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product._id}
            product={{
              id: product._id,
              name: product.title,
              price: product.price,
              image: product.image,
            }}
          />
        ))}
      </div>
    </section>
  );
}