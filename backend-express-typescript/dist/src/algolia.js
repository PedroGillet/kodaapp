import { algoliasearch } from "algoliasearch";
import config from "./config/config.js";
export const algoliaClient = algoliasearch(config.algolia.application_id, config.algolia.search_api_key);
/*export const algoliaAnaliticsClient = algoliaClient.initAnalytics({
  apiKey: config.algolia.search_api_key
});
algoliaAnaliticsClient.customGet()*/ 
//# sourceMappingURL=algolia.js.map