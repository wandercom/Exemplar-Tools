export const SITE_STATS = {
  properTools: 23,
  activeResearchPapers: 26,
  tests: "15,000+",
  languages: 6,
} as const;

export const PROFESSIONAL_BOOKS = [
  "Privacy",
  "The Cage and the Mirror",
  "Applied Synthesis",
  "Beyond Code",
] as const;

export const RESEARCH_FOUNDATION =
  `${SITE_STATS.activeResearchPapers} papers written. ${PROFESSIONAL_BOOKS.length} professional books. Then the code.`;
