export default function ProductToolbar() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
      {/* Product Count */}
      <p className="text-sm text-gray-600">Showing all products</p>

      {/* Shorting */}
      <div className="flex items-center gap-2">
        <label htmlFor="sort" className="text-sm text-gray-600">
          Sort by:
        </label>

        <select
          id="sort"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-500"
          defaultValue="featured"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: - High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </div>
  );
}
