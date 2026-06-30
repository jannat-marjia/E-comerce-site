const categories = [
  "Electronics",
  "Fashion",
  "Beauty",
  "Groceries",
  "Sports",
  "Books",
  "Gaming",
  "Home",
];

export default function Categories() {
  return (
    <section className="my-10">
      <h2 className="text-3xl font-bold mb-6">Categories</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {categories.map((cat) => (
          <div
            key={cat}
            className="bg-white shadow-md rounded-xl p-5 text-center hover:shadow-lg"
          >
            {cat}
          </div>
        ))}
      </div>
    </section>
  );
}