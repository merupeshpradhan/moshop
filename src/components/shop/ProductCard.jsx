import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
      {/* Product Image */}
      <div className="relative h-56 w-full bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 hover:scale-110"
        />

        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-md bg-red-500 px-2 py-1 text-xs font-semibold text-white">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Discount Badge */}

      {/* Product Detials */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">{product.name}</h3>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.price}
          </span>
          <span className="text-sm text-gray-400 line-through">
            ₹{product.originalPrice}
          </span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-4 block rounded-md bg-gray-900 px-4 py-2 text-center text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-700 "
        >
          View Product
        </Link>
      </div>
    </div>
  );
}
