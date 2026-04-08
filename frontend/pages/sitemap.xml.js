import api from '../lib/api';

function generateSiteMap(baseUrl, products = []) {
  const productUrls = products
    .map((product) => `<url><loc>${baseUrl}/products/${product.slug}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`)
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url><loc>${baseUrl}</loc><changefreq>daily</changefreq><priority>1.0</priority></url>
    <url><loc>${baseUrl}/products</loc><changefreq>daily</changefreq><priority>0.9</priority></url>
    <url><loc>${baseUrl}/blog</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>
    ${productUrls}
  </urlset>`;
}

export async function getServerSideProps({ res }) {
  const baseUrl = 'http://localhost:3000';
  const response = await api.get('/products').catch(() => ({ data: [] }));
  const sitemap = generateSiteMap(baseUrl, response.data || []);

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return { props: {} };
}

export default function SiteMap() {
  return null;
}
