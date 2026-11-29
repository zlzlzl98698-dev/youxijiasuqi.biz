import type { SecondaryTopicData } from './types';
import { ACCELERATORS_L2 } from './01-accelerators';
import { PRICING_L2 } from './02-pricing';
import { PLATFORMS_L2 } from './03-platforms';
import { REGIONS_L2 } from './04-regions';
import { DIAGNOSTICS_L2 } from './05-diagnostics';
import { NETWORK_TECH_L2 } from './06-network-tech';
import { CLIENTS_L2 } from './07-clients';
import { GUIDES_L2 } from './08-guides';
import { TROUBLESHOOTING_L2 } from './09-troubleshooting';
import { NETWORK_SERVICES_L2 } from './10-network-services';

export type { SecondaryTopicData, TopicSectionBlock } from './types';

export const ALL_SECONDARY_TOPICS: SecondaryTopicData[] = [
  ...ACCELERATORS_L2,
  ...PRICING_L2,
  ...PLATFORMS_L2,
  ...REGIONS_L2,
  ...DIAGNOSTICS_L2,
  ...NETWORK_TECH_L2,
  ...CLIENTS_L2,
  ...GUIDES_L2,
  ...TROUBLESHOOTING_L2,
  ...NETWORK_SERVICES_L2,
];

const TOPIC_MAP = new Map<string, SecondaryTopicData>(
  ALL_SECONDARY_TOPICS.map((item) => [`${item.section}/${item.slug}`, item]),
);

export function getSecondaryTopic(section: string, slug: string): SecondaryTopicData | undefined {
  return TOPIC_MAP.get(`${section}/${slug}`);
}
