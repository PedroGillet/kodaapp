import { env } from "process";
import dotenv from 'dotenv';
/**
 * This line:
 * dotenv.config();
 * is to load the .env variables :),
 * interesting !
 */
dotenv.config();
const config = {
    port: Number(process.env.PORT) || 3003,
    database: {
        host: "localhost"
    },
    files: {
        algorithm: process.env.algorithm,
        CKEY: process.env.CRYPTING_KEY
    },
    google: {
        gemini: {
            // key: "AIzaSyAB2ghCh3207uFEQ7ui_B1FvSUuZR8E_rA"
            key: process.env.GEMINI_API_KEY
        }
    },
    algolia: {
        application_id: process.env.ALGOLIA_APPLICATION_ID,
        search_api_key: process.env.ALGOLIA_SEARCH_API_KEY
    }
};
export default config;
//# sourceMappingURL=config.js.map