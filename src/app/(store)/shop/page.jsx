import ShopContent from "@/components/shop/ShopContent";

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
      <ShopContent />
    </main>
  );
}
