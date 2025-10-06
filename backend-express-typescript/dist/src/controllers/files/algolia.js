import config from "../../config/config.js";
import { algoliaClient } from "../../algolia.js";
// import multer from 'multer';
// const upload = multer();
// algoliasearch()
/*const algoliaClient = algoliasearch(
  config.algolia.application_id,
  config.algolia.search_api_key
);*/
/**
 * This index name should be same in the firestore functions for the function:
 * onDocumentWrite3
 *
 * Filters to work you should go in indexing page for example:
 * https://dashboard.algolia.com/apps/CDFMFFI7AA/explorer/configuration/documents_by_createdAt_desc/facets
 * and under configuration->Attributes for faceting you should set filter only attributes
 */
// const ALGOLIA_INDEX_NAME = 'documents';
const ALGOLIA_REPLICA_DESC_SORTING = 'documents_by_createdAt_desc';
export const AlgoliaLoadFiles = async (
// req: Request,
req, res, next) => {
    try {
        let results;
        // let algoliaFiles = [];
        let filtersFinal = "";
        try {
            filtersFinal = `userId:${req.body.filter_userId} ${req.body.filters_equal} ${req.body.filters_not_equal}`;
            results = await algoliaClient.search([
                {
                    // indexName: `${ALGOLIA_INDEX_NAME}`,
                    indexName: `${ALGOLIA_REPLICA_DESC_SORTING}`,
                    // query: req.body.search,
                    params: {
                        query: req.body.search,
                        page: 0,
                        hitsPerPage: 20,
                        filters: filtersFinal
                    },
                },
            ]);
        }
        catch (errorAlgolia) {
            return res.status(400).json({
                error: 'Algolia queries not good',
                errorAlgolia: errorAlgolia,
                stackTrace: errorAlgolia.stackTrace
            });
        }
        const { testingVariable } = req.body;
        const Result0 = results.results[0];
        res.status(200).json({
            message: "Loading the files completed!",
            message2: "Loading the files should be set of array.",
            testingVariable: testingVariable,
            files: Result0.hits,
            filtersFinal: filtersFinal,
            // files: results
            // filters: req.body.filters,
            // filter_userId: req.body.filters.userId,
            filter_userId: req.body.filter_userId,
            filters_equal: req.body.filters_equal,
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Error happened',
            error: error,
            // filtes: req.body.filters
        });
    }
};
export const AlgoliaLoadCountNewDocuments = async (
// req: Request,
req, res, next) => {
    try {
        let results;
        //let algoliaFiles = [];
        try {
            results = await algoliaClient.search([
                {
                    // indexName: `${ALGOLIA_INDEX_NAME}`,
                    indexName: `${ALGOLIA_REPLICA_DESC_SORTING}`,
                    // query: "",
                    params: {
                        query: "",
                        page: 0,
                        hitsPerPage: 1,
                        filters: `userId:${req.body.filter_userId} AND NOT opened:true`
                    },
                },
            ]);
        }
        catch (errorAlgolia) {
            return res.status(400).json({
                error: 'Algolia queries not good',
                errorAlgolia: errorAlgolia,
                stackTrace: errorAlgolia.stackTrace
            });
        }
        const { testingVariable } = req.body;
        const result0 = results.results[0];
        res.status(200).json({
            message: "Loading the files completed!",
            message2: "Loading the files should be set of array.",
            testingVariable: testingVariable,
            files: result0.hits,
            algoliaResult0: result0,
            totalCount: result0.nbHits
            // files: results
        });
    }
    catch (error) {
        return res.status(500).json({
            error: true,
            errorFromServer: error,
            message: "Algolia load counts new documents have error."
        });
    }
};
export const LoadAlgoliaTheCountOfTheDocumentsThatShouldRenew = async (
// req: Request,
req, res, next) => {
    try {
        let results;
        //let algoliaFiles = [];
        try {
            // Calculate the start and end of the date range in seconds
            const today = new Date();
            const todayTimestamp = Math.floor(today.getTime() / 1000); // Get today's timestamp in seconds
            // Add 20 days (20 * 24 * 60 * 60 = 1,728,000 seconds)
            const twentyDaysInSeconds = 20 * 24 * 60 * 60;
            const twentyDaysFromNowTimestamp = todayTimestamp + twentyDaysInSeconds;
            results = await algoliaClient.search([
                {
                    // indexName: `${ALGOLIA_INDEX_NAME}`,
                    indexName: `${ALGOLIA_REPLICA_DESC_SORTING}`,
                    // query: req.body.search !== undefined ? req.body.search : "",
                    params: {
                        query: req.body.search !== undefined ? req.body.search : "",
                        page: 0,
                        hitsPerPage: req.body.hitsPerPage !== undefined ? req.body.hitsPerPage : 1,
                        filters: `userId:${req.body.filter_userId} AND ai_dateEnded>=${todayTimestamp} AND ai_dateEnded<=${twentyDaysFromNowTimestamp}`
                    },
                },
            ]);
        }
        catch (errorAlgolia) {
            return res.status(400).json({
                error: 'Algolia queries not good',
                errorAlgolia: errorAlgolia,
                stackTrace: errorAlgolia.stackTrace
            });
        }
        const { testingVariable } = req.body;
        const Result0 = results.results[0];
        res.status(200).json({
            message: "Loading the files completed!",
            message2: "Loading the files should be set of array.",
            testingVariable: testingVariable,
            files: Result0.hits,
            algoliaResult0: Result0,
            totalCount: Result0.nbHits
            // files: results
        });
    }
    catch (error) {
        return res.status(500).json({
            error: true,
            errorFromServer: error,
            message: "Algolia load counts new documents have error."
        });
    }
};
//# sourceMappingURL=algolia.js.map