const axios = require('axios');
const env = require('../config/env');

async function sendInquiryReceivedMessage({ buyerName, phoneNumber, inquiryId }) {
  if (!env.whatsappEnabled || !env.whatsappApiUrl || !env.whatsappToken || !phoneNumber) {
    return { skipped: true, reason: 'WhatsApp config disabled or missing phone number' };
  }

  const payload = {
    messaging_product: 'whatsapp',
    to: phoneNumber,
    type: 'template',
    template: {
      name: env.whatsappTemplateName,
      language: { code: 'en_US' },
      components: [
        {
          type: 'body',
          parameters: [
            { type: 'text', text: buyerName || 'Buyer' },
            { type: 'text', text: inquiryId }
          ]
        }
      ]
    }
  };

  const response = await axios.post(env.whatsappApiUrl, payload, {
    headers: {
      Authorization: `Bearer ${env.whatsappToken}`,
      'Content-Type': 'application/json'
    },
    timeout: 10000
  });

  return { skipped: false, data: response.data };
}

module.exports = { sendInquiryReceivedMessage };
