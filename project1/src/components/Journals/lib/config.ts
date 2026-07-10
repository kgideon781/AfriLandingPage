// @/components/lib/config.ts

// Same-origin: nginx proxies /journal_api/ to the Django host. Relative
// URLs let us avoid Chrome-for-Android's silent HTTPS-upgrade failure on
// cross-origin plain-HTTP fetches (see dashboard revamp notes).
export const BASE_URL = "";

export const API_ENDPOINTS = {
  JOURNALS_SEARCH: `/journal_api/journals/search/`,
  RECOMMENDED: `/journal_api/journals/recommended/`,
  ARTICLES_SEARCH: `/journal_api/articles/search/`,
};
