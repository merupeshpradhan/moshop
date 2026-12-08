
import Link from "next/link";
import Container from "@/components/layout/Container";

export default function Home() {
  return (
    <Container className="py-16">
      <section className="rounded-2xl bg-blue-600 px-8 py-16 text-center text-white">
        <h1 className="text-4xl font-bold sm:text-5xl">
          Welcome to MoShop
        </h1>

        <p className="mt-4 text-lg text-blue-100">
          Discover amazing products at great prices.
        </p>

        <Link
          href="/products"
          className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-600 hover:bg-gray-100"
        >
          Shop Now
        </Link>
      </section>

      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Shop with MoShop
        </h2>

        <p className="mt-3 text-gray-600">
          Your favourite products, all in one place.
        </p>
      </section>
    </Container>
  );
}
