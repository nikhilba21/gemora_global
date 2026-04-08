# Gemora Global - B2B + B2C Imitation Jewellery eCommerce

Production-ready monorepo for a full-stack export-focused jewellery platform.

## Structure

- `frontend/` - Next.js + Tailwind storefront and admin UI
- `backend/` - Express API (MVC) + JWT auth + Prisma
- `database/` - Prisma schema, seed, migrations target

## Quick Start

### 1) Prerequisites
- Node.js 20+
- PostgreSQL 15+

### 2) Configure environment

```bash
cp backend/.env.example backend/.env
cp frontend/.env.local.example frontend/.env.local
cp database/.env.example database/.env
```

### 3) Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
cd ../database && npm install
```

### 4) Setup database

```bash
cd database
npx prisma generate
npx prisma db push
npm run seed
```

### 5) Run apps

In terminal 1:
```bash
cd backend
npm run dev
```

In terminal 2:
```bash
cd frontend
npm run dev
```

## Default URLs
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000/api`

## Key Features
- Role-based JWT auth (Admin / Wholesale / Retail)
- Wholesale visibility + MOQ tier pricing
- RFQ inquiry workflow and admin lead management
- Cart, checkout, country pricing, currency conversion
- SEO-ready SSR pages + sitemap + robots + export keyword optimization
- AI recommendation endpoint for similar catalogue products
- WhatsApp Cloud API integration for automated inquiry acknowledgements
- Mock export shipping integrations (DHL/FedEx)

## WhatsApp API Setup
Set in `backend/.env`:
- `WHATSAPP_API_URL`
- `WHATSAPP_TOKEN`
- `WHATSAPP_TEMPLATE_NAME`
- `WHATSAPP_ENABLED=true`

The backend sends an automated template message after successful inquiry creation.

## Production Notes
- Enable HTTPS and secure cookies via reverse proxy.
- Move JWT secret + DB credentials to secret manager.
- Replace mock shipping providers with real carrier APIs.
- Add object storage (S3/GCS) + CDN for production images.
