interface IConfiguration {
    port: number;
    database: {
        host: string;
    };
    files: {
        algorithm: string;
        CKEY: string;
    };
    google: {
        gemini: {
            key: string;
        };
    };
    algolia: {
        application_id: string;
        search_api_key: string;
    };
}
declare const config: IConfiguration;
export default config;
//# sourceMappingURL=config.d.ts.map