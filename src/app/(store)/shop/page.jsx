import ProductCard from "@/components/shop/ProductCard";
import ProductToolbar from "@/components/shop/ProductToolbar";
import ShopSidebar from "@/components/shop/ShopSidebar";
import products from "@/data/products";

export default function page() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      {/* Shop Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Shop</h1>

        <p className="mt-2 text-gray-600">
          Explore our collection and find products you'll love
        </p>
      </div>

      {/* Breadcrumb */}
      <div className="mb-8 text-sm text-gray-500">Home / Shop</div>

      {/* Shop Content */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        {/* Sidebar */}
        <ShopSidebar />

        {/* Product Area */}
        <section className="rounded-lg border border-gray-200 p-5 md:col-span-3">
          <h2 className="text-lg font-semibold text-gray-900">All Products</h2>

          {/* Product Toolbar */}
          <ProductToolbar />

          {/* Product Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
