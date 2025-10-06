import type { NextFunction, Response } from "express";
import type { CustomRequest } from "../../interfaces/routes.js";
export declare const AlgoliaLoadFiles: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const AlgoliaLoadCountNewDocuments: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const LoadAlgoliaTheCountOfTheDocumentsThatShouldRenew: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=algolia.d.ts.map