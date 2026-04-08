import Head from 'next/head';
import InquiryForm from '../../components/InquiryForm';
import RecommendationStrip from '../../components/RecommendationStrip';
import api from '../../lib/api';

const exportKeywords = 'imitation jewellery exporter, wholesale kundan jewellery, bridal jewellery supplier, fashion jewellery manufacturer, bulk jewellery india';

export default function ProductDetailPage({ product, recommendations }) {
  const preview = product.images?.[0]?.imageUrl || '/images/placeholder.jpg';
  return (
    <>
      <Head>
        <title>{product.metaTitle || `${product.name} | Gemora Global`}</title>
        <meta name="description" content={product.metaDescription || product.description} />
        <meta name="keywords" content={`${product.name}, ${exportKeywords}`} />
        <meta property="og:title" content={product.metaTitle || product.name} />
        <meta property="og:description" content={product.metaDescription || product.description} />
      </Head>
      <div className="container-default py-10">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <img src={preview} alt={product.name} className="rounded-lg border w-full h-[420px] object-cover" />
            <div className="grid grid-cols-4 gap-3 mt-3">
              {product.images?.map((image) => (
                <img key={image.id} src={image.imageUrl} alt={image.altText || product.name} className="border rounded h-20 w-full object-cover" />
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-stone-500">{product.category.name}</p>
            <h1 className="text-3xl font-semibold">{product.name}</h1>
            <p className="text-stone-700">{product.description}</p>
            <div className="bg-white border rounded p-4">
              <p className="font-medium">Retail Price: ${Number(product.basePriceRetail).toFixed(2)}</p>
              <p className="font-medium">Wholesale From: ${Number(product.basePriceWholesale).toFixed(2)}</p>
              <p className="text-sm mt-2">MOQ: {product.moq} units</p>
            </div>
            <InquiryForm product={product} />
          </div>
        </div>
        <RecommendationStrip recommendations={recommendations} />
      </div>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const [productResponse, recResponse] = await Promise.all([
    api.get(`/products/${params.slug}`),
    api.get(`/products/${params.slug}/recommendations`).catch(() => ({ data: { recommendations: [] } }))
  ]);

  return {
    props: {
      product: productResponse.data,
      recommendations: recResponse.data.recommendations || []
    }
  };
}
