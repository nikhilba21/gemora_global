import Link from 'next/link';

export default function RecommendationStrip({ recommendations = [] }) {
  if (!recommendations.length) return null;

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold mb-4">AI Recommended for Similar Buyers</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendations.map((product) => (
          <article key={product.id} className="bg-white border rounded-lg overflow-hidden">
            <img src={product.images?.[0]?.imageUrl || '/images/placeholder.jpg'} alt={product.name} className="h-44 w-full object-cover" />
            <div className="p-3">
              <p className="font-medium">{product.name}</p>
              <p className="text-xs text-stone-500 mt-1">{product.reason} · Score {product.recommendationScore}</p>
              <Link href={`/products/${product.slug}`} className="text-brand text-sm inline-block mt-2">View product</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
