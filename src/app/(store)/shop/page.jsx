import Image from "next/image";
import Container from "@/components/layout/Container";

const products = [
  {
    id: 1,
    name: "Glow Serum Vitamin C",
    brand: "Lumi",
    category: "Beauty Products",
    price: 899,
    rating: 4.8,
    reviews: 1520,
    discount: 30,
    image: "/images/products/glow-serum.jpg",
  },
  {
    id: 2,
    name: "Pulse Smartphone 5G",
    brand: "Nova",
    category: "Electronics",
    price: 21999,
    rating: 4.4,
    reviews: 1290,
    discount: 15,
    image: "/images/products/smartphone.jpg",
  },
  {
    id: 3,
    name: "Aero Wireless Headphones",
    brand: "Sonic",
    category: "Electronics",
    price: 4999,
    rating: 4.6,
    reviews: 842,
    discount: 30,
    image: "/images/products/headphones.jpg",
  },
  {
    id: 4,
    name: "Stride Knit Sneakers",
    brand: "Kora",
    category: "Shoes",
    price: 3299,
    rating: 4.5,
    reviews: 623,
    discount: 20,
    image: "/images/products/sneakers.jpg",
  },
  {
    id: 5,
    name: "Urban Commuter Backpack",
    brand: "Kora",
    category: "Accessories",
    price: 2799,
    rating: 4.5,
    reviews: 481,
    discount: 30,
    image: "/images/products/backpack.jpg",
  },
  {
    id: 6,
    name: "Classic Chronograph Watch",
    brand: "Aurel",
    category: "Accessories",
    price: 6499,
    rating: 4.7,
    reviews: 731,
    discount: 35,
    image: "/images/products/watch.jpg",
  },
  {
    id: 7,
    name: "Trail Running Shoes",
    brand: "Kora",
    category: "Shoes",
    price: 4199,
    rating: 4.4,
    reviews: 392,
    discount: 24,
    image: "/images/products/running-shoes.jpg",
  },
  {
    id: 8,
    name: "Pearl Drop Earrings",
    brand: "Aurel",
    category: "Accessories",
    price: 1299,
    rating: 4.6,
    reviews: 262,
    discount: 20,
    image: "/images/products/earrings.jpg",
  },
];

const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Shoes",
  "Accessories",
  "Home and Living",
  "Beauty Products",
];

const brands = [
  "Sonic",
  "Nova",
  "Kora",
  "Aurel",
  "Mode",
  "Hearth",
  "Lumi",
  "Optix",
];

export default function ShopPage() {
  return (
    <Container className="py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
        <p className="mt-1 text-sm text-gray-500">8 products</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr]">
        {/* Sidebar filters */}
        <aside className="h-fit rounded-xl border bg-white p-5">
          <h2 className="mb-4 font-semibold">Category</h2>

          <div className="space-y-3">
            {categories.map((category) => (
              <label
                key={category}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <input
                  type="radio"
                  name="category"
                  defaultChecked={category === "All"}
                />
                {category}
              </label>
            ))}
          </div>

          <div className="my-6 border-t" />

          <h2 className="mb-3 font-semibold">Price up to ₹50,000</h2>
          <input
            type="range"
            min="0"
            max="50000"
            defaultValue="50000"
            className="w-full accent-violet-600"
          />

          <div className="my-6 border-t" />

          <h2 className="mb-4 font-semibold">Brand</h2>

          <div className="space-y-3">
            {brands.map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <input type="checkbox" />
                {brand}
              </label>
            ))}
          </div>

          <div className="my-6 border-t" />

          <h2 className="mb-4 font-semibold">Rating</h2>

          <div className="space-y-3 text-sm text-gray-600">
            <label className="flex gap-2">
              <input type="radio" name="rating" /> 4.5★ & Up
            </label>
            <label className="flex gap-2">
              <input type="radio" name="rating" /> 4★ & Up
            </label>
            <label className="flex gap-2">
              <input type="radio" name="rating" /> 3★ & Up
            </label>
            <label className="flex gap-2">
              <input type="radio" name="rating" defaultChecked /> Any
            </label>
          </div>

          <div className="my-6 border-t" />

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" />
            In stock only
          </label>
        </aside>

        {/* Products section */}
        <section>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="search"
              placeholder="Search in results"
              className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-violet-500 sm:max-w-xs"
            />

            <select className="rounded-lg border bg-white px-4 py-3 text-sm">
              <option>Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Top Rated</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative flex h-52 items-center justify-center bg-gray-100">
                  <span className="absolute left-3 top-3 rounded-full bg-white px-2 py-1 text-xs font-semibold text-rose-500">
                    -{product.discount}%
                  </span>

                  <button
                    type="button"
                    aria-label={`Add ${product.name} to wishlist`}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg"
                  >
                    ♡
                  </button>

                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-4">
                  <p className="text-xs text-gray-400">{product.brand}</p>

                  <h2 className="mt-1 min-h-10 text-sm font-semibold text-gray-900">
                    {product.name}
                  </h2>

                  <p className="mt-2 text-sm text-amber-500">
                    ★ {product.rating}{" "}
                    <span className="text-xs text-gray-400">
                      ({product.reviews})
                    </span>
                  </p>

                  <p className="mt-2 font-bold text-gray-900">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  <button
                    type="button"
                    className="mt-3 w-full rounded-lg bg-violet-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </Container>
  );
}
