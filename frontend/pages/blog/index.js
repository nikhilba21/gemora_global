import Head from 'next/head';

const samplePosts = [
  {
    slug: 'bridal-jewellery-trends-2026',
    title: 'Bridal Jewellery Trends for 2026',
    excerpt: 'Top imitation bridal styles global buyers are sourcing this year.'
  },
  {
    slug: 'how-to-import-imitation-jewellery',
    title: 'How to Import Imitation Jewellery in Bulk',
    excerpt: 'A practical guide for first-time distributors and wholesalers.'
  }
];

export default function BlogListingPage() {
  return (
    <>
      <Head>
        <title>Blog | Gemora Global</title>
        <meta name="description" content="Insights on export, trends, and wholesale imitation jewellery." />
      </Head>
      <div className="container-default py-10">
        <h1 className="text-3xl font-bold mb-6">Export Insights</h1>
        <div className="space-y-4">
          {samplePosts.map((post) => (
            <article key={post.slug} className="bg-white border rounded p-4">
              <h2 className="font-semibold text-xl">{post.title}</h2>
              <p className="text-stone-600 mt-2">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
