import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  if (!product) {
    return <h2 className="text-center mt-10">Loading...</h2>;
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="grid md:grid-cols-2 gap-10">

        <div>
          <img
            src={product.image}
            alt={product.title}
            className="rounded-xl shadow-lg w-full"
          />
        </div>

        <div>
          <h1 className="text-4xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-orange-500 text-3xl font-bold mb-4">
            ৳ {product.price}
          </p>

          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          <button className="bg-orange-500 text-white px-8 py-3 rounded-lg">
            Add To Cart
          </button>
        </div>

      </div>
    </div>
  );
}