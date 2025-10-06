import type { NextFunction, Response } from "express";
import type { CustomRequest } from "../../interfaces/routes.js";
/**
 * results: {"iv": {"data": [75, 154, 15, 246, 133, 60, 195, 186, 2, 166, 200, 134, 246, 72, 195, 136], "type": "Buffer"}, "key": {"data": [236, 110, 147, 77, 94, 88, 48, 28, 60, 124, 170, 72, 198, 21, 117, 132, 34, 249, 95, 199, 54, 248, 57, 62, 173, 110, 236, 20, 16, 167, 226, 9], "type": "Buffer"}, "message": "Crypting done"}
 */
export declare const ExpressCryptAndUploadTheFile: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const GetTemporaryFileURLToken: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
export declare const GetTheFile: (req: CustomRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=crypting.d.ts.map