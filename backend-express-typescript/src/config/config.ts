import { env } from "process";
import dotenv from 'dotenv';

/**
 * This line:
 * dotenv.config();
 * is to load the .env variables :),
 * interesting !
 */
dotenv.config();

interface IConfiguration {
  port: number,

  database: {
    host: string
  },

  files: {
    algorithm: string,
    CKEY: string
  },

  google: {
    gemini: {
      key: string
    }
  },

  algolia: {
    application_id: string,
    search_api_key: string
  }
}

const config: IConfiguration = {
  port: Number(process.env.PORT) || 3003,
  database: {
    host: "localhost"
  },
  files: {
    algorithm: process.env.algorithm as string,
    CKEY: process.env.CRYPTING_KEY as string
  },
  google: {
    gemini: {
      // key: "AIzaSyAB2ghCh3207uFEQ7ui_B1FvSUuZR8E_rA"
      key: process.env.GEMINI_API_KEY as string
    }
  },
  algolia: {
    application_id: process.env.ALGOLIA_APPLICATION_ID as string,
    search_api_key: process.env.ALGOLIA_SEARCH_API_KEY as string
  }
};

export default config;