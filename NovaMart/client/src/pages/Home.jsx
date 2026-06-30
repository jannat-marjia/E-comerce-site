import Navbar from "../components/Navbar";
import Categories from "../components/Categories";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4">

        <div className="bg-orange-500 h-[400px] rounded-2xl my-6 flex items-center justify-center text-white text-5xl font-bold">
          NovaMart Mega Sale
        </div>

        <Categories />

        <ProductGrid />

      </main>

      <Footer />
    </>
  );
}