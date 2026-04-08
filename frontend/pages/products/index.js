import Head from 'next/head';
import ProductCard from '../../components/ProductCard';
import api from '../../lib/api';

const exportKeywords = 'imitation jewellery export, wholesale fashion jewellery, kundan jewellery supplier, indian artificial jewellery manufacturer, bulk bridal jewellery';

export default function ProductListingPage({ products }) {
  return (
    <>
      <Head>
        <title>Jewellery Collection | Gemora Global</title>
        <meta name="description" content="Explore wholesale and retail imitation jewellery collection for global distributors and buyers." />
        <meta name="keywords" content={exportKeywords} />
        <meta property="og:title" content="Gemora Global Jewellery Collection" />
      </Head>
      <div className="container-default py-10">
        <h1 className="text-3xl font-bold mb-6">Product Collection</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </>
  );
}

export async function getServerSideProps() {
  const response = await api.get('/products');
  return { props: { products: response.data } };
}
