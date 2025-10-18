export const NEWS_CATEGORIES = ['Press', 'Camps', 'Mentorship'] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export const ALL_NEWS_FILTERS = ['All', ...NEWS_CATEGORIES] as const;
