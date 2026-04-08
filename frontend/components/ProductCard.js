import Link from 'next/link';

export default function ProductCard({ product }) {
  const image = product.images?.[0]?.imageUrl || '/images/placeholder.jpg';
  return (
    <div className="bg-white rounded-lg border overflow-hidden hover:shadow-md transition">
      <img src={image} alt={product.name} className="h-64 w-full object-cover" />
      <div className="p-4">
        <p className="text-xs uppercase text-stone-500">{product.category?.name}</p>
        <h3 className="font-semibold text-lg mt-1">{product.name}</h3>
        <p className="text-sm mt-1 text-stone-600 line-clamp-2">{product.description}</p>
        <Link href={`/products/${product.slug}`} className="inline-block mt-3 text-brand font-medium">View Details</Link>
      </div>
    </div>
  );
}
