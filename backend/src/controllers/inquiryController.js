const prisma = require('../config/prisma');
const { sendInquiryReceivedMessage } = require('../services/whatsappService');

async function createInquiry(req, res) {
  const { message, currency, country, items } = req.body;

  const inquiry = await prisma.inquiry.create({
    data: {
      message,
      currency,
      country,
      userId: req.user.id,
      items: {
        create: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          variant: item.variant
        }))
      }
    },
    include: { items: true, user: true }
  });

  const whatsapp = await sendInquiryReceivedMessage({
    buyerName: inquiry.user.fullName,
    phoneNumber: inquiry.user.whatsappNumber,
    inquiryId: inquiry.id
  }).catch((error) => ({ skipped: true, reason: error.message }));

  return res.status(201).json({ ...inquiry, whatsapp });
}

async function getInquiries(req, res) {
  const where = req.user.role === 'ADMIN' ? {} : { userId: req.user.id };
  const inquiries = await prisma.inquiry.findMany({
    where,
    include: { user: true, items: { include: { product: true } } },
    orderBy: { createdAt: 'desc' }
  });
  return res.json(inquiries);
}

async function updateInquiryStatus(req, res) {
  const inquiry = await prisma.inquiry.update({
    where: { id: req.params.id },
    data: { status: req.body.status }
  });
  return res.json(inquiry);
}

module.exports = { createInquiry, getInquiries, updateInquiryStatus };
