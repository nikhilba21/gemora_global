function getCurrencyRate(currency) {
  const rates = { USD: 1, EUR: 0.92, INR: 83 };
  return rates[currency] || 1;
}

function resolveUnitPrice({ product, quantity, role, currency, country }) {
  const tiers = [...(product.tiers || [])].sort((a, b) => b.minQuantity - a.minQuantity);
  const matchedTier = tiers.find((tier) => quantity >= tier.minQuantity && tier.currency === 'USD');

  let usdPrice;
  if (role === 'WHOLESALE_BUYER') {
    usdPrice = matchedTier ? Number(matchedTier.price) : Number(product.basePriceWholesale);
  } else {
    usdPrice = Number(product.basePriceRetail);
  }

  if (country && product.countryPricing && product.countryPricing[country]) {
    const directCountryPrice = product.countryPricing[country];
    if (currency === 'INR' && country === 'IN') return Number(directCountryPrice);
  }

  const converted = usdPrice * getCurrencyRate(currency);
  return Number(converted.toFixed(2));
}

function calculateShipping({ provider, country, totalQuantity }) {
  const base = provider === 'FEDEX' ? 35 : 30;
  const countryFactor = ['US', 'DE', 'UK'].includes(country) ? 1.2 : 1;
  return Number((base + totalQuantity * 0.8) * countryFactor).toFixed(2);
}

module.exports = { resolveUnitPrice, calculateShipping };
