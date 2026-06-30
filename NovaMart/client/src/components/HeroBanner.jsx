export default function HeroBanner() {
  return (
    <section className="mt-6">
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-2xl h-[420px] flex items-center px-12">
        <div className="text-white">
          <h1 className="text-6xl font-bold mb-4">
            Mega Sale 2026
          </h1>

          <p className="text-xl mb-6">
            Up to 70% Off On Electronics, Fashion & More
          </p>

          <button className="bg-white text-orange-500 px-8 py-3 rounded-lg font-semibold">
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
}