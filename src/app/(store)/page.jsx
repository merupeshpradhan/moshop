import Link from "next/link";
import Image from "next/image";

const categories = [
  { name: "Electronics", icon: "📱", description: "Gadgets and devices" },
  { name: "Fashion", icon: "👕", description: "Style for everyone" },
  { name: "Footwear", icon: "👟", description: "Shoes for every occasion" },
  { name: "Accessories", icon: "⌚", description: "Complete your look" },
];

const featuredProducts = [
  {
    id: 1,
    name: "Smartphone",
    price: 14999,
    image: "/images/products/smartphone.jpg",
  },
  {
    id: 2,
    name: "Headphones",
    price: 2499,
    image: "/images/products/headphones.jpg",
  },
  {
    id: 3,
    name: "Sneakers",
    price: 1999,
    image: "/images/products/sneakers.jpg",
  },
  {
    id: 4,
    name: "Glow Serum",
    price: 599,
    image: "/images/products/glow-serum.jpg",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col items-center justify-between gap-10 rounded-2xl bg-blue-50 px-8 py-16 md:flex-row md:px-16">
          <div className="max-w-xl">
            <p className="mb-4 font-semibold text-blue-600">
              Welcome to MoShop
            </p>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
              Discover Products You'll Love
            </h1>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Explore quality products at great prices. Enjoy a simple and
              convenient shopping experience with MoShop.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Shop Now
            </Link>
          </div>

          <div className="flex h-64 w-full max-w-md items-center justify-center rounded-xl bg-blue-100">
            <span className="text-6xl font-bold text-blue-600">MoShop</span>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
          <p className="mt-2 text-gray-600">
            Explore our popular product categories.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href="/shop"
              className="rounded-xl border bg-white p-8 text-center transition hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg"
            >
              <div className="mb-4 text-5xl">{category.icon}</div>

              <h3 className="text-lg font-semibold text-gray-900">
                {category.name}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Featured Products
          </h2>

          <p className="mt-2 text-gray-600">
            Check out some of our popular products.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-xl border bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-56 w-full bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-4"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  {product.name}
                </h3>

                <p className="mt-2 text-lg font-bold text-blue-600">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>

                <Link
                  href="/shop"
                  className="mt-4 block rounded-lg bg-blue-600 px-4 py-2 text-center font-semibold text-white transition hover:bg-blue-700"
                >
                  View Product
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
