import fs from 'node:fs';
import path from 'node:path';

const plans = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/plans.json'), 'utf8'));
const errors = [];

const accCount = plans.filter((p) => p.productType === 'game-accelerator').length;
const cbCount = plans.filter((p) => p.productType === 'cross-border-service').length;

if (accCount === 0) errors.push('No game-accelerator plans separated in plans.json');
if (cbCount === 0) errors.push('No cross-border-service plans in plans.json');

for (const p of plans) {
  if (!['game-accelerator', 'cross-border-service'].includes(p.productType)) {
    errors.push(`Invalid productType on ${p.planId}`);
  }
  if (!Array.isArray(p.priceHistory) || p.priceHistory.length === 0) {
    errors.push(`Missing priceHistory on ${p.planId}`);
  }
  if (p.billingCycle === 'annual' && !p.isMonthlyEquivalentOnly) {
    errors.push(`Annual plan ${p.planId} must flag isMonthlyEquivalentOnly=true`);
  }
}

if (errors.length > 0) {
  console.error('[audit-pricing] FAILED:', errors);
  process.exit(1);
}
console.log(
  `[audit-pricing] PASS — ${plans.length} plans verified (${accCount} game-accelerator + ${cbCount} cross-border-service), strict separation & priceHistory intact.`
);
