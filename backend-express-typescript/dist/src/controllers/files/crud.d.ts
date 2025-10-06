import type { NextFunction, Response } from "express";
import type { CustomRequest } from "../../interfaces/routes.js";
export declare const DemoFileController: (req: CustomRequest, res: Response, next: NextFunction) => void;
/**
 * DeleteDocument will delete the document folder,
 * also will delete the document object from firebase database
 * @param req
 * @param res
 * @param next
 */
export declare const DeleteDocument: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const SetDocumentOpened: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=crud.d.ts.map