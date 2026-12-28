import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      {/* Product Image */}
      <div className="relative h-56 w-full bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Product Detials */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900">{product.name}</h3>

        <div className="mt-2 flex items-center gap-2">
          <span className="font-bold text-gray-900">₹{product.price}</span>
          <span className="text-sm text-gray-400 line-through">
            ₹{product.originalPrice}
          </span>
        </div>

        <Link href={`/products/${product.slug}`} className="mt-4 block rounded-md bg-gray-900 px-4 py-2 text-center text-sm font-medium text-white hover:bg-gray-700">View Product</Link>
      </div>
    </div>
  );
}
