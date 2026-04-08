const prisma = require('../config/prisma');
const { rankRecommendations } = require('../services/recommendationService');

async function getProducts(req, res) {
  const { category, search } = req.query;
  const products = await prisma.product.findMany({
    where: {
      isPublished: true,
      category: category ? { slug: category } : undefined,
      name: search ? { contains: search, mode: 'insensitive' } : undefined
    },
    include: { category: true, images: true, tiers: true, variants: true },
    orderBy: { createdAt: 'desc' }
  });

  res.json(products);
}

async function getProductBySlug(req, res) {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.slug },
    include: { category: true, images: true, tiers: true, variants: true }
  });

  if (!product) return res.status(404).json({ message: 'Product not found' });
  return res.json(product);
}

async function getRecommendations(req, res) {
  const base = await prisma.product.findUnique({
    where: { slug: req.params.slug },
    include: { variants: true, tiers: true }
  });

  if (!base) return res.status(404).json({ message: 'Product not found' });

  const candidates = await prisma.product.findMany({
    where: { isPublished: true },
    include: { category: true, images: true, variants: true, tiers: true }
  });

  const recommendations = rankRecommendations(base, candidates);
  return res.json({ model: 'rule-based-ai-v1', productSlug: req.params.slug, recommendations });
}

async function createProduct(req, res) {
  const product = await prisma.product.create({ data: req.body });
  return res.status(201).json(product);
}

module.exports = { getProducts, getProductBySlug, getRecommendations, createProduct };
