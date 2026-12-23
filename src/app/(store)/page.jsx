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

      {/* Promotional Banner Section */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="flex flex-col items-center justify-between gap-8 rounded-2xl bg-blue-600 px-8 py-12 text-center text-white md:flex-row md:px-16 md:text-left">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-wider text-blue-100">
              Special Offer
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Get 20% Off Your First Order
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-blue-100">
              Discover amazing products and enjoy special savings on your first
              purchase at MoShop.
            </p>
          </div>

          <Link
            href="/shop"
            className="shrink-0 rounded-lg bg-white px-7 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Explore Now
          </Link>
        </div>
      </section>

      {/* Why Choose MoShop Section */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Why Choose MoShop?
          </h2>

          <p className="mt-2 text-gray-600">
            We make your shopping experience simple and enjoyable.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border bg-white p-8 text-center">
            <div className="mb-4 text-5xl">🔒</div>

            <h3 className="text-xl font-semibold text-gray-900">
              Secure Shopping
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Shop with confidence through a safe and secure shopping
              experience.
            </p>
          </div>

          <div className="rounded-xl border bg-white p-8 text-center">
            <div className="mb-4 text-5xl">🚚</div>

            <h3 className="text-xl font-semibold text-gray-900">
              Fast Delivery
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              Get your favourite products delivered conveniently to your
              doorstep.
            </p>
          </div>

          <div className="rounded-xl border bg-white p-8 text-center">
            <div className="mb-4 text-5xl">🎧</div>

            <h3 className="text-xl font-semibold text-gray-900">
              Customer Support
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              We're here to help you with your shopping questions and concerns.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-2xl bg-gray-100 px-6 py-12 text-center md:px-16">
          <h2 className="text-3xl font-bold text-gray-900">
            Subscribe to Our Newsletter
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Get the latest updates, new arrivals, and special offers directly in
            your inbox.
          </p>

          <form className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email address"
              className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
            />

            <button
              type="button"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Subscribe
            </button>
          </form>
          
        </div>
      </section>
    </>
  );
}
