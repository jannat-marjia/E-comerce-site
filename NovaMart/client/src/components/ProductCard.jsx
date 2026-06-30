import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      <Link to={`/product/${product.id}`}>
      <img
        src={product.image}
        alt={product.name}
        className="h-48 w-full object-cover"
        onError={(e) => {
        e.target.src = "https://picsum.photos/300/300";
     }}
      />

        <div className="p-4">
          <h3 className="font-semibold text-lg">
            {product.name}
          </h3>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <p className="text-orange-500 font-bold text-xl">
          ৳ {product.price}
        </p>

      <button
  onClick={() => {
    console.log("Added:", product);
    dispatch(addToCart(product));
  }}
  className="w-full mt-3 bg-orange-500 text-white py-2 rounded-lg"
>
  Add To Cart
</button>
      </div>
    </div>
  );
}