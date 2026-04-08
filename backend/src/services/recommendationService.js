function toNumber(value) {
  return typeof value === 'number' ? value : Number(value || 0);
}

function buildFeatureVector(product) {
  return {
    wholesale: toNumber(product.basePriceWholesale),
    retail: toNumber(product.basePriceRetail),
    moq: toNumber(product.moq),
    variants: (product.variants || []).length,
    tiers: (product.tiers || []).length
  };
}

function calculateSimilarityScore(base, target) {
  const baseFeatures = buildFeatureVector(base);
  const targetFeatures = buildFeatureVector(target);

  const numericDistance =
    Math.abs(baseFeatures.wholesale - targetFeatures.wholesale) * 0.3 +
    Math.abs(baseFeatures.retail - targetFeatures.retail) * 0.25 +
    Math.abs(baseFeatures.moq - targetFeatures.moq) * 0.2 +
    Math.abs(baseFeatures.variants - targetFeatures.variants) * 0.15 +
    Math.abs(baseFeatures.tiers - targetFeatures.tiers) * 0.1;

  const categoryBoost = base.categoryId === target.categoryId ? 40 : 0;
  const score = Math.max(1, 100 - numericDistance + categoryBoost);

  return Number(score.toFixed(2));
}

function rankRecommendations(baseProduct, candidates = []) {
  return candidates
    .filter((candidate) => candidate.id !== baseProduct.id)
    .map((candidate) => ({
      ...candidate,
      recommendationScore: calculateSimilarityScore(baseProduct, candidate),
      reason: baseProduct.categoryId === candidate.categoryId
        ? 'Similar category demand pattern'
        : 'Comparable pricing and MOQ profile'
    }))
    .sort((a, b) => b.recommendationScore - a.recommendationScore)
    .slice(0, 6);
}

module.exports = { rankRecommendations };
