const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  whatsappApiUrl: process.env.WHATSAPP_API_URL,
  whatsappToken: process.env.WHATSAPP_TOKEN,
  whatsappTemplateName: process.env.WHATSAPP_TEMPLATE_NAME || 'inquiry_received',
  whatsappEnabled: String(process.env.WHATSAPP_ENABLED).toLowerCase() === 'true'
};
