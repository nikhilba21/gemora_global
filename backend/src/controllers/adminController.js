const prisma = require('../config/prisma');

async function getDashboardSummary(req, res) {
  const [topProducts, revenueAggregate, countryUsers] = await Promise.all([
    prisma.orderItem.groupBy({ by: ['productId'], _sum: { quantity: true }, orderBy: { _sum: { quantity: 'desc' } }, take: 5 }),
    prisma.order.aggregate({ _sum: { totalAmount: true } }),
    prisma.user.groupBy({ by: ['country'], _count: true })
  ]);

  res.json({
    topProducts,
    revenue: revenueAggregate._sum.totalAmount || 0,
    countryUsers
  });
}

module.exports = { getDashboardSummary };
