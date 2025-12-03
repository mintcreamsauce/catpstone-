import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const products = await getProducts();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />)
      )}
    </div>
  );
}
