import Head from 'next/head';
import Link from 'next/link';
import ProductCard from '../components/ProductCard';
import api from '../lib/api';

const exportKeywords = 'imitation jewellery exporter india, jewellery wholesaler, fashion jewellery manufacturer, global B2B jewellery supplier, bridal jewellery export';

export default function Home({ products }) {
  return (
    <>
      <Head>
        <title>Gemora Global | Imitation Jewellery Exporter</title>
        <meta name="description" content="B2B and retail imitation jewellery manufacturer and exporter for global buyers, wholesalers and distributors." />
        <meta name="keywords" content={exportKeywords} />
        <meta property="og:title" content="Gemora Global - Imitation Jewellery Export" />
      </Head>
      <section className="bg-brand text-white py-16">
        <div className="container-default">
          <h1 className="text-4xl font-bold">Global Imitation Jewellery Export Partner</h1>
          <p className="mt-4 max-w-2xl">Serving wholesalers, distributors and modern retailers with MOQ-friendly catalog and fast international delivery.</p>
          <Link href="/products" className="inline-block mt-6 bg-white text-brand px-6 py-3 rounded font-medium">Explore Collection</Link>
        </div>
      </section>
      <section className="container-default py-12">
        <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </>
  );
}

export async function getServerSideProps() {
  const response = await api.get('/products');
  return { props: { products: response.data.slice(0, 6) } };
}
