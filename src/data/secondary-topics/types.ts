export interface TopicSectionBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  codeBlock?: {
    label: string;
    code: string;
  };
}

export interface SecondaryTopicData {
  section: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  topicType: string;
  primaryKeyword: string;
  longTailKeywords: string[];
  searchIntent: string;
  keywordBoundary: string;
  directAnswer: string;
  sections: TopicSectionBlock[];
  relatedLinks: { title: string; href: string; note: string }[];
  backlogTopics: { title: string; keyword: string; intent: string; priority: 'P0' | 'P1' | 'P2' }[];
  faq: { q: string; a: string }[];
  dataNote: string;
  updatedAt: string;
}
