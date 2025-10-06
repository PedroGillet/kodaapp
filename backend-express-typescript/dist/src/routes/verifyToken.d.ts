import type { NextFunction, Response } from "express";
import type { CustomRequest } from "../interfaces/routes.js";
export declare const verifyToken: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=verifyToken.d.ts.map