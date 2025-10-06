import type { NextFunction, Response } from "express";
import type { CustomRequest } from "../../interfaces/routes.js";
/**
 * GetUserDetails
 * @param req
 * @param res
 * @param next
 * @returns object with the userDetails, and userCurrentSubscrition and other thigns also
 */
export declare const GetUserDetails: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const UpdateTheDetails: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=crud.d.ts.map