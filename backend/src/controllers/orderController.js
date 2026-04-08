const prisma = require('../config/prisma');
const { resolveUnitPrice, calculateShipping } = require('../services/pricingService');

async function createOrder(req, res) {
  const { items, currency = 'USD', shippingAddress, shippingProvider = 'DHL', country = 'US' } = req.body;

  const productIds = items.map((item) => item.productId);
  const products = await prisma.product.findMany({ where: { id: { in: productIds } }, include: { tiers: true } });

  const mapped = items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    const unitPrice = resolveUnitPrice({
      product,
      quantity: item.quantity,
      role: req.user.role,
      currency,
      country
    });
    return { ...item, unitPrice, lineTotal: unitPrice * item.quantity };
  });

  const subtotal = mapped.reduce((sum, item) => sum + item.lineTotal, 0);
  const shippingCost = Number(calculateShipping({ provider: shippingProvider, country, totalQuantity: mapped.reduce((s, i) => s + i.quantity, 0) }));
  const totalAmount = subtotal + shippingCost;

  const order = await prisma.order.create({
    data: {
      userId: req.user.id,
      currency,
      subtotal,
      shippingCost,
      totalAmount,
      shippingAddress,
      shippingProvider,
      items: {
        create: mapped.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          variant: item.variant,
          unitPrice: item.unitPrice
        }))
      }
    },
    include: { items: true }
  });

  return res.status(201).json(order);
}

async function getOrders(req, res) {
  const where = req.user.role === 'ADMIN' ? {} : { userId: req.user.id };
  const orders = await prisma.order.findMany({ where, include: { items: { include: { product: true } }, user: true } });
  return res.json(orders);
}

module.exports = { createOrder, getOrders };
