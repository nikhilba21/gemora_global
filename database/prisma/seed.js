const { PrismaClient, Role } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('Admin@123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@gemora.global' },
    update: {},
    create: {
      fullName: 'Platform Admin',
      email: 'admin@gemora.global',
      password,
      role: Role.ADMIN,
      country: 'IN'
    }
  });

  const categories = [
    { name: 'Kundan', slug: 'kundan' },
    { name: 'Bridal', slug: 'bridal' },
    { name: 'Earrings', slug: 'earrings' },
    { name: 'Necklace', slug: 'necklace' }
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat
    });
  }

  const kundan = await prisma.category.findUnique({ where: { slug: 'kundan' } });
  await prisma.product.upsert({
    where: { slug: 'royal-kundan-set' },
    update: {},
    create: {
      name: 'Royal Kundan Set',
      slug: 'royal-kundan-set',
      description: 'Premium imitation kundan set crafted for weddings and export markets.',
      sku: 'GK-001',
      basePriceRetail: 89,
      basePriceWholesale: 55,
      moq: 20,
      categoryId: kundan.id,
      countryPricing: { US: 89, IN: 6999, DE: 83 },
      images: {
        create: [
          { imageUrl: '/images/kundan-1.jpg', altText: 'Kundan set front' },
          { imageUrl: '/images/kundan-2.jpg', altText: 'Kundan set detail' }
        ]
      },
      tiers: {
        create: [
          { minQuantity: 20, price: 55, currency: 'USD' },
          { minQuantity: 100, price: 50, currency: 'USD' }
        ]
      },
      variants: {
        create: [
          { color: 'Gold', size: 'Standard', stock: 500 },
          { color: 'Rose Gold', size: 'Standard', stock: 350 }
        ]
      }
    }
  });

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
