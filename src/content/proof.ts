export interface ProofCase {
  niche: string;
  title: string;
  context: string;
  outcome: string;
}

export const proofCases: ProofCase[] = [
  {
    niche: 'Business creator',
    title: 'Strong attention, weak monetisation',
    context:
      'Audience trust and steady engagement, but no product strategy beyond occasional low-ticket drops. Revenue plateaued despite content quality climbing.',
    outcome:
      'We identified a transformation-based digital product angle the audience was already asking for in comments, validated demand, and shaped an offer aligned with the existing content cadence.',
  },
  {
    niche: 'Education creator',
    title: 'Too many ideas, no clear direction',
    context:
      'A long product backlog with three half-built drafts and no clear best bet. Trying to pick the right one without a method.',
    outcome:
      'Instead of guessing, we ran AI-assisted concept generation across the audience signal, narrowed the field through demand and fit scoring, and chose the most commercially viable direction in days.',
  },
  {
    niche: 'Wellness creator',
    title: 'Did not want to become the product factory',
    context:
      'Audience was there, opportunity was obvious, but time and execution bandwidth were limited. The creator did not want a second full-time job behind the scenes.',
    outcome:
      'The Delight Digital partnership made it possible to move from idea to launchable asset without loading all production onto the creator. AI carried the build weight; we carried the strategy.',
  },
];
