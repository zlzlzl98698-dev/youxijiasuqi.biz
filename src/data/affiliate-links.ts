import brandsData from './brands.json';

export interface AffiliateLinkEntry {
  url: string;
  source: string;
  status: string;
}

export interface BrandAffiliateConfig {
  slug: string;
  brandName: string;
  hasConflict: boolean;
  primaryUrl: string;
  allLinks: AffiliateLinkEntry[];
  rel: 'nofollow sponsored noopener';
  target: '_blank';
  disclosure: string;
}

export const AFFILIATE_DISCLOSURE =
  '含推广链接，通过链接注册可能为本站带来佣金，不影响用户支付价格。';

export const AFFILIATE_REL = 'nofollow sponsored noopener' as const;

export const AFFILIATE_LINKS: Record<string, BrandAffiliateConfig> = Object.fromEntries(
  brandsData.map((b) => [
    b.slug,
    {
      slug: b.slug,
      brandName: b.name,
      hasConflict: b.affiliateLinks.length > 1,
      primaryUrl: b.affiliateLinks[0]?.url ?? '',
      allLinks: b.affiliateLinks,
      rel: AFFILIATE_REL,
      target: '_blank' as const,
      disclosure: AFFILIATE_DISCLOSURE,
    },
  ])
);

export function getAffiliateConfig(slug: string): BrandAffiliateConfig | undefined {
  return AFFILIATE_LINKS[slug];
}
