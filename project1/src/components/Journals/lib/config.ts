// @/components/lib/config.ts

// Change this one line to update the URL everywhere in your app

// export const BASE_URL = "http://localhost:8000";
// export const BASE_URL = "https://backend.afrikajournals.org";
export const BASE_URL = "http://10.176.203.209:8000";
// Example of how you might structure endpoints
export const API_ENDPOINTS = {
  JOURNALS_SEARCH: `${BASE_URL}/journal_api/journals/search/`,
  RECOMMENDED: `${BASE_URL}/journal_api/journals/recommended/`,
};
